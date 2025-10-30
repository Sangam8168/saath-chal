import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet } from "react-native";

interface ProgressProps {
  value?: number; // 0–100
  color?: string;
  backgroundColor?: string;
  height?: number;
  borderRadius?: number;
}

export const Progress: React.FC<ProgressProps> = ({
  value = 0,
  color = "#3b82f6", // Tailwind blue-500
  backgroundColor = "#e5e7eb", // Tailwind gray-200
  height = 10,
  borderRadius = 9999,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: value,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const widthInterpolated = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View
      style={[
        styles.container,
        { backgroundColor, height, borderRadius },
      ]}
    >
      <Animated.View
        style={[
          styles.bar,
          { width: widthInterpolated, backgroundColor: color, borderRadius },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
  },
  bar: {
    height: "100%",
  },
});
