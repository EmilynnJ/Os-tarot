import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { ImmersiveAvatar } from "@/components/immersive-avatar";
import { useColors } from "@/hooks/use-colors";

interface DrawnCard {
  name: string;
  position?: string;
  upright: boolean;
  meaning: string;
}

export default function ReadingScreen() {
  const router = useRouter();
  const colors = useColors();
  const params = useLocalSearchParams();
  const [showFullReading, setShowFullReading] = useState(false);

  const question = params.question as string;
  const spreadType = params.spreadType as string;
  const cardsJson = params.cards as string;
  const interpretation = params.interpretation as string;

  const cards: DrawnCard[] = cardsJson ? JSON.parse(cardsJson) : [];

  const handleNewReading = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  // Show immersive avatar first, then full reading details
  if (!showFullReading) {
    return (
      <ImmersiveAvatar
        interpretation={interpretation}
        onComplete={() => setShowFullReading(true)}
      />
    );
  }

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="gap-6">
          {/* Header with question */}
          <View className="items-center gap-2 mb-4">
            <Text className="text-2xl font-bold text-foreground text-center">
              Your Reading
            </Text>
            <Text className="text-sm text-muted text-center italic">
              "{question}"
            </Text>
          </View>

          {/* Cards Display */}
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              {spreadType === "single" ? "Card Drawn" : "Cards Drawn"}
            </Text>
            
            <View className={spreadType === "three-card" ? "flex-row gap-3 flex-wrap" : "gap-3"}>
              {cards.map((card, index) => (
                <View
                  key={index}
                  className="bg-surface rounded-2xl p-4 border-2"
                  style={{
                    borderColor: colors.border,
                    flex: spreadType === "three-card" ? 1 : undefined,
                    minWidth: spreadType === "three-card" ? 100 : undefined,
                  }}
                >
                  {card.position && (
                    <Text className="text-xs font-semibold mb-2" style={{ color: colors.primary }}>
                      {card.position.toUpperCase()}
                    </Text>
                  )}
                  <Text className="text-base font-bold text-foreground mb-1">
                    {card.name}
                  </Text>
                  <Text className="text-xs text-muted">
                    {card.upright ? "Upright" : "Reversed"}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Interpretation */}
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              Oracle's Guidance
            </Text>
            <View className="bg-surface rounded-2xl p-5 border-2" style={{ borderColor: colors.border }}>
              <Text className="text-base text-foreground leading-relaxed">
                {interpretation}
              </Text>
            </View>
          </View>

          {/* Card Meanings */}
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              Card Meanings
            </Text>
            {cards.map((card, index) => (
              <View
                key={index}
                className="bg-surface rounded-xl p-4 border"
                style={{ borderColor: colors.border }}
              >
                <Text className="text-sm font-bold text-foreground mb-2">
                  {card.name} ({card.upright ? "Upright" : "Reversed"})
                </Text>
                <Text className="text-sm text-muted leading-relaxed">
                  {card.meaning}
                </Text>
              </View>
            ))}
          </View>

          {/* New Reading Button */}
          <TouchableOpacity
            className="rounded-full py-4 px-8 mt-4"
            style={{ backgroundColor: colors.primary }}
            onPress={handleNewReading}
          >
            <Text className="text-center font-bold text-lg" style={{ color: colors.background }}>
              New Reading
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
