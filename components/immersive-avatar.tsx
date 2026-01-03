import { View, Text, Dimensions } from "react-native";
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

interface ImmersiveAvatarProps {
  interpretation: string;
  onComplete?: () => void;
}

const { width, height } = Dimensions.get("window");

/**
 * Immersive Avatar Component
 * Creates a fullscreen, immersive experience where the mystic oracle
 * appears to be speaking directly to the user - no boxes, no frames,
 * just the avatar filling the screen naturally
 */
export function ImmersiveAvatar({ interpretation, onComplete }: ImmersiveAvatarProps) {
  const colors = useColors();
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  
  // Subtle breathing/presence animation
  const breathe = useSharedValue(1);

  useEffect(() => {
    // Subtle scale animation to simulate presence/breathing
    breathe.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 3000 }),
        withTiming(1, { duration: 3000 })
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

  const breatheStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breathe.value }],
  }));

  return (
    <View style={{ flex: 1, width, height, backgroundColor: colors.background }}>
      {/* Cosmic ethereal background - vibrant */}
      <Image
        source={require("@/assets/images/cosmic-background.webp")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.7,
        }}
        contentFit="cover"
      />
      
      {/* Deep mystical dark overlay */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(5, 0, 20, 0.65)",
        }}
      />
      
      {/* Mystical violet atmospheric glow */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(85, 10, 140, 0.2)",
        }}
      />
      {/* Fullscreen avatar - no boxes, no frames */}
      <Animated.View style={[{ flex: 1, width: "100%", height: "100%" }, breatheStyle]}>
        <Image
          source={require("@/assets/images/mystic-avatar.jpg")}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />
      </Animated.View>

      {/* Seamless gradient overlay for text readability */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50%",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        }}
      />

      {/* Floating interpretation text at bottom */}
      <View
        style={{
          position: "absolute",
          bottom: 40,
          left: 20,
          right: 20,
          paddingVertical: 20,
        }}
      >
        {/* Speaking indicator */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: colors.primary,
              marginRight: 4,
            }}
          />
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: colors.primary,
              opacity: 0.7,
              marginRight: 4,
            }}
          />
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: colors.primary,
              opacity: 0.4,
              marginRight: 12,
            }}
          />
          <Text style={{ color: colors.foreground, fontSize: 14, fontWeight: "600" }}>
            {isComplete ? "The Oracle has spoken" : "The Oracle speaks..."}
          </Text>
        </View>

        {/* Interpretation text with typewriter effect */}
        <Text
          style={{
            color: colors.foreground,
            fontSize: 16,
            lineHeight: 24,
            textShadowColor: "rgba(0, 0, 0, 0.8)",
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 4,
          }}
        >
          {displayedText}
          {!isComplete && (
            <Text style={{ color: colors.primary }}>▊</Text>
          )}
        </Text>
      </View>
    </View>
  );
}
