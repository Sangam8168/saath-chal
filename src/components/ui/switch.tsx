import React from "react";
import { Switch as RNSwitch, View, StyleSheet } from "react-native";
import { useColorScheme } from "react-native";

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export const Switch: React.FC<SwitchProps> = ({ value, onValueChange, disabled, className }) => {
  const scheme = useColorScheme(); // "light" | "dark"

  const isDark = scheme === "dark";

  return (
    <View style={[styles.container]}>
      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        thumbColor={value ? (isDark ? "#fff" : "#fff") : isDark ? "#888" : "#f4f3f4"}
        trackColor={{
          false: isDark ? "#444" : "#ccc",
          true: isDark ? "#2563eb" : "#3b82f6", // primary colors (blue)
        }}
        ios_backgroundColor={isDark ? "#444" : "#ccc"}
        style={styles.switch}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  switch: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }],
  },
});
