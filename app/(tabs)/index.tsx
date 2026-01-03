import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from "react-native-reanimated";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { trpc } from "@/lib/trpc";
import { useColors } from "@/hooks/use-colors";

type SpreadType = "single" | "three-card";

// Animated Mystic Avatar Component
function MysticAvatar() {
  const colors = useColors();
  const glowOpacity = useSharedValue(0.3);
  const floatY = useSharedValue(0);

  useEffect(() => {
    // Pulsing glow effect
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 2000 }),
        withTiming(0.3, { duration: 2000 })
      ),
      -1,
      false
    );

    // Floating animation
    floatY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 2500 }),
        withTiming(0, { duration: 2500 })
      ),
      -1,
      false
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <View className="relative w-full" style={{ height: 500 }}>
      {/* Mystical background glow - subtle */}
      <Animated.View
        style={[
          glowStyle,
          {
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: colors.primary,
            opacity: 0.05,
          },
        ]}
      />

      {/* Avatar image with float animation - seamlessly blended */}
      <Animated.View style={[floatStyle, { width: "100%", height: "100%", alignItems: "center", justifyContent: "center" }]}>
        <Image
          source={require("@/assets/images/mystic-avatar.jpg")}
          style={{ width: "100%", height: "100%", opacity: 0.95 }}
          contentFit="cover"
        />
      </Animated.View>

      {/* Soft fade at edges using semi-transparent overlays */}
      {/* Top fade */}
      {[...Array(8)].map((_, i) => (
        <View
          key={`top-${i}`}
          pointerEvents="none"
          style={{
            position: "absolute",
            top: i * 10,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: colors.background,
            opacity: (8 - i) * 0.1,
          }}
        />
      ))}
      {/* Bottom fade */}
      {[...Array(8)].map((_, i) => (
        <View
          key={`bottom-${i}`}
          pointerEvents="none"
          style={{
            position: "absolute",
            bottom: i * 10,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: colors.background,
            opacity: (8 - i) * 0.1,
          }}
        />
      ))}
      {/* Left fade */}
      {[...Array(6)].map((_, i) => (
        <View
          key={`left-${i}`}
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: i * 10,
            width: 10,
            backgroundColor: colors.background,
            opacity: (6 - i) * 0.12,
          }}
        />
      ))}
      {/* Right fade */}
      {[...Array(6)].map((_, i) => (
        <View
          key={`right-${i}`}
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: i * 10,
            width: 10,
            backgroundColor: colors.background,
            opacity: (6 - i) * 0.12,
          }}
        />
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const [question, setQuestion] = useState("");
  const [spreadType, setSpreadType] = useState<SpreadType>("single");

  const createReadingMutation = trpc.tarot.createReading.useMutation({
    onSuccess: (data) => {
      // Navigate to reading display screen with reading data
      router.push({
        pathname: "/reading" as any,
        params: {
          readingId: data.id,
          question: data.question,
          spreadType: data.spreadType,
          cards: JSON.stringify(data.cards),
          interpretation: data.interpretationText,
        },
      });
    },
    onError: (error) => {
      console.error("Failed to create reading:", error);
    },
  });

  const handleBeginReading = async () => {
    if (!question.trim()) {
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    createReadingMutation.mutate({
      question: question.trim(),
      spreadType,
    });
  };

  return (
    <ScreenContainer>
      {/* Cosmic ethereal background */}
      <Image
        source={require("@/assets/images/cosmic-background.webp")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.25,
        }}
        contentFit="cover"
      />
      
      <View className="p-6" style={{ position: "relative", zIndex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-8 justify-center">
          {/* Animated Mystic Avatar */}
          <View className="items-center">
            <MysticAvatar />
          </View>

          {/* Header with mystical welcome */}
          <View className="items-center gap-3">
            <Text className="text-4xl font-bold text-foreground text-center">
              Mystic Oracle
            </Text>
            <Text className="text-base text-muted text-center leading-relaxed">
              Seek guidance from the ancient cards. Ask your question and let the cosmos reveal its wisdom.
            </Text>
          </View>

          {/* Question Input */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-foreground">Your Question</Text>
            <TextInput
              className="bg-surface rounded-2xl p-4 text-foreground border-2 border-border min-h-[120px]"
              placeholder="What guidance do you seek?"
              placeholderTextColor={colors.muted}
              value={question}
              onChangeText={setQuestion}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              returnKeyType="done"
              editable={!createReadingMutation.isPending}
            />
          </View>

          {/* Spread Type Selector */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-foreground">Choose Your Spread</Text>
            <View className="flex-row gap-3">
              <TouchableOpacity
                className="flex-1 bg-surface rounded-xl p-4 border-2"
                style={{
                  borderColor: spreadType === "single" ? colors.primary : colors.border,
                  opacity: createReadingMutation.isPending ? 0.6 : 1,
                }}
                onPress={() => {
                  if (!createReadingMutation.isPending) {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setSpreadType("single");
                  }
                }}
                disabled={createReadingMutation.isPending}
              >
                <Text
                  className="text-center font-semibold"
                  style={{ color: spreadType === "single" ? colors.primary : colors.foreground }}
                >
                  Single Card
                </Text>
                <Text className="text-xs text-muted text-center mt-1">
                  Quick insight
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 bg-surface rounded-xl p-4 border-2"
                style={{
                  borderColor: spreadType === "three-card" ? colors.primary : colors.border,
                  opacity: createReadingMutation.isPending ? 0.6 : 1,
                }}
                onPress={() => {
                  if (!createReadingMutation.isPending) {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setSpreadType("three-card");
                  }
                }}
                disabled={createReadingMutation.isPending}
              >
                <Text
                  className="text-center font-semibold"
                  style={{ color: spreadType === "three-card" ? colors.primary : colors.foreground }}
                >
                  Three-Card
                </Text>
                <Text className="text-xs text-muted text-center mt-1">
                  Past · Present · Future
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Begin Reading Button */}
          <TouchableOpacity
            className="rounded-full py-4 px-8"
            style={{
              backgroundColor: colors.primary,
              opacity: !question.trim() || createReadingMutation.isPending ? 0.5 : 1,
            }}
            onPress={handleBeginReading}
            disabled={!question.trim() || createReadingMutation.isPending}
          >
            {createReadingMutation.isPending ? (
              <View className="flex-row items-center justify-center gap-2">
                <ActivityIndicator color={colors.background} />
                <Text className="text-center font-bold text-lg" style={{ color: colors.background }}>
                  Consulting the Oracle...
                </Text>
              </View>
            ) : (
              <Text className="text-center font-bold text-lg" style={{ color: colors.background }}>
                Begin Reading
              </Text>
            )}
          </TouchableOpacity>

          {createReadingMutation.isError && (
            <Text className="text-error text-center text-sm">
              Unable to connect to the Oracle. Please try again.
            </Text>
          )}
        </View>
      </ScrollView>
      </View>
    </ScreenContainer>
  );
}
