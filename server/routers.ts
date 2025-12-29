import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { randomUUID } from "crypto";
import { drawCards, type SpreadType } from "./tarot/draw";
import { generateInterpretation } from "./interpretation/generate";
import { getDb } from "./db";
import { readings, personaConfigs } from "../drizzle/schema";
import { eq } from "drizzle-orm";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Tarot readings router
  tarot: router({
    // Draw cards and generate interpretation
    createReading: publicProcedure
      .input(
        z.object({
          question: z.string().min(1, "Question is required"),
          spreadType: z.enum(["single", "three-card"]),
        })
      )
      .mutation(async ({ input }) => {
        const { question, spreadType } = input;

        // Draw cards
        const drawnCards = drawCards(spreadType as SpreadType);

        // Generate interpretation
        const interpretationText = await generateInterpretation(question, drawnCards);

        // Get persona version
        const db = await getDb();
        let personaVersion = "v1";
        if (db) {
          const personas = await db.select().from(personaConfigs).limit(1);
          if (personas.length > 0) {
            personaVersion = personas[0].version;
          }
        }

        // Create reading record
        const readingId = randomUUID();
        const reading = {
          id: readingId,
          question,
          spreadType,
          cards: JSON.stringify(drawnCards),
          interpretationText,
          avatarMediaUrl: null, // Will be set by avatar generation
          personaVersion,
        };

        // Save to database
        if (db) {
          try {
            await db.insert(readings).values(reading);
          } catch (error) {
            console.error("Failed to save reading:", error);
          }
        }

        return {
          id: readingId,
          question,
          spreadType,
          cards: drawnCards,
          interpretationText,
          avatarMediaUrl: null,
          personaVersion,
        };
      }),

    // Get reading by ID
    getReading: publicProcedure
      .input(z.object({ id: z.string().uuid() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error("Database not available");
        }

        const result = await db
          .select()
          .from(readings)
          .where(eq(readings.id, input.id))
          .limit(1);

        if (result.length === 0) {
          throw new Error("Reading not found");
        }

        const reading = result[0];
        return {
          id: reading.id,
          question: reading.question,
          spreadType: reading.spreadType,
          cards: JSON.parse(reading.cards),
          interpretationText: reading.interpretationText,
          avatarMediaUrl: reading.avatarMediaUrl,
          personaVersion: reading.personaVersion,
          createdAt: reading.createdAt,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
