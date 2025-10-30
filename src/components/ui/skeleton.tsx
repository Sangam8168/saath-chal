import React from "react";
import { View, Animated, StyleSheet, ViewStyle } from "react-native";

interface SkeletonProps {
  style?: ViewStyle | ViewStyle[];
}

/**
 * Simple animated skeleton placeholder for React Native.
 * Equivalent to: <div className="animate-pulse rounded-md bg-muted" />
 */
export const Skeleton: React.FC<SkeletonProps> = ({ style }) => {
  const opacity = React.useRef(new Animated.Value(0.3)).current;

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return <Animated.View style={[styles.skeleton, { opacity }, style]} />;
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#E5E7EB", // Tailwind "bg-muted"-like gray
    borderRadius: 8, // rounded-md
    height: 20,
    width: 100,
  },
});
