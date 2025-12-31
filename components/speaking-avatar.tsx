import { View, Text } from "react-native";
import { useEffect, useState } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Image } from "expo-image";
import { useColors } from "@/hooks/use-colors";

interface SpeakingAvatarProps {
  interpretation: string;
  onComplete?: () => void;
}

/**
 * Speaking Avatar Component
 * Displays the full-body mystic avatar with animated "speaking" effects
 * and typewriter text reveal to simulate the oracle delivering the reading
 */
export function SpeakingAvatar({ interpretation, onComplete }: SpeakingAvatarProps) {
  const colors = useColors();
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  
  // Pulsing glow effect for "speaking"
  const glowOpacity = useSharedValue(0.3);
  const glowScale = useSharedValue(1);

  useEffect(() => {
    // Enhanced pulsing glow while speaking
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.9, { duration: 800 }),
        withTiming(0.3, { duration: 800 })
      ),
      -1,
      false
    );

    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 800 }),
        withTiming(1, { duration: 800 })
      ),
      -1,
      false
    );
  }, []);

  // Typewriter effect for interpretation text
  useEffect(() => {
    if (!interpretation) return;

    let currentIndex = 0;
    const typingSpeed = 30; // milliseconds per character

    const interval = setInterval(() => {
      if (currentIndex <= interpretation.length) {
        setDisplayedText(interpretation.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [interpretation, onComplete]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: glowScale.value }],
  }));

  return (
    <View className="w-full rounded-2xl overflow-hidden" style={{ height: 500 }}>
      <View className="relative w-full h-full">
        {/* Animated background glow */}
        <Animated.View
          style={[
            glowStyle,
            {
              position: "absolute",
              width: "100%",
              height: "100%",
              backgroundColor: colors.primary,
              opacity: 0.2,
            },
          ]}
        />

        {/* Full-body avatar image */}
        <Image
          source={require("@/assets/images/mystic-avatar.webp")}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />

        {/* Speaking overlay with interpretation text */}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: 20,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            minHeight: 150,
          }}
        >
          {/* Speaking indicator */}
          <View className="flex-row items-center justify-center mb-3">
            <View
              className="w-2 h-2 rounded-full mr-1"
              style={{ backgroundColor: colors.primary }}
            />
            <View
              className="w-2 h-2 rounded-full mr-1"
              style={{ backgroundColor: colors.primary, opacity: 0.7 }}
            />
            <View
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: colors.primary, opacity: 0.4 }}
            />
            <Text className="text-foreground text-sm font-semibold ml-3">
              {isComplete ? "The Oracle has spoken" : "The Oracle speaks..."}
            </Text>
          </View>

          {/* Interpretation text with typewriter effect */}
          <Text className="text-foreground text-base leading-relaxed">
            {displayedText}
            {!isComplete && (
              <Text style={{ color: colors.primary }}>▊</Text>
            )}
          </Text>
        </View>
      </View>
    </View>
  );
}
