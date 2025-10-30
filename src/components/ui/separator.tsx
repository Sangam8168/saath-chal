import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  style?: ViewStyle;
  color?: string;
  thickness?: number;
}

export const Separator: React.FC<SeparatorProps> = ({
  orientation = "horizontal",
  style,
  color = "#E5E7EB", // default gray border color
  thickness = 1,
}) => {
  return (
    <View
      style={[
        styles.base,
        orientation === "horizontal"
          ? { height: thickness, width: "100%", backgroundColor: color }
          : { width: thickness, height: "100%", backgroundColor: color },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  base: {
    alignSelf: "stretch",
  },
});
