import * as React from "react";
import { View, Text, StyleSheet } from "react-native";

// class-variance-authority & cn (class merging) are web-only utilities
// In React Native, we just use StyleSheet or inline styles instead.
const badgeVariants = StyleSheet.create({
  default: {
    backgroundColor: "#2563EB", // primary
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  secondary: {
    backgroundColor: "#6B7280", // secondary
  },
  destructive: {
    backgroundColor: "#DC2626", // red
  },
  outline: {
    borderWidth: 1,
    borderColor: "#000",
  },
});

interface BadgeProps {
  variant?: keyof typeof badgeVariants;
  children?: React.ReactNode;
  style?: object;
}

function Badge({ variant = "default", children, style }: BadgeProps) {
  return (
    <View style={[badgeVariants[variant], style]}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

export { Badge, badgeVariants };

const styles = StyleSheet.create({
  text: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
});
