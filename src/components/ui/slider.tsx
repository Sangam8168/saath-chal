import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import SliderRN from "@react-native-community/slider";

interface SliderProps {
  value?: number;
  onValueChange?: (value: number) => void;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
  style?: ViewStyle | ViewStyle[];
  trackColor?: string;
  thumbColor?: string;
  disabled?: boolean;
}

/**
 * A styled React Native slider component
 * Equivalent of Radix Slider with Tailwind styling.
 */
export const Slider: React.FC<SliderProps> = ({
  value = 0,
  onValueChange,
  minimumValue = 0,
  maximumValue = 100,
  step = 1,
  style,
  trackColor = "#E5E7EB", // Tailwind 'bg-secondary'
  thumbColor = "#2563EB", // Tailwind 'bg-primary' (blue-600)
  disabled = false,
}) => {
  return (
    <View style={[styles.container, style]}>
      <SliderRN
        value={value}
        onValueChange={onValueChange}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        step={step}
        minimumTrackTintColor={thumbColor}
        maximumTrackTintColor={trackColor}
        thumbTintColor={thumbColor}
        disabled={disabled}
        style={styles.slider}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
  },
  slider: {
    width: "100%",
    height: 40,
  },
});
