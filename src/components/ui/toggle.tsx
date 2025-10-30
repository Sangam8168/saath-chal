import React, { useState, forwardRef } from "react";
import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";

type Variant = "default" | "outline";
type Size = "default" | "sm" | "lg";

interface ToggleProps {
  variant?: Variant;
  size?: Size;
  onPress?: (isOn: boolean) => void;
  defaultPressed?: boolean;
  disabled?: boolean;
  label?: string;
  style?: ViewStyle;
}

export const Toggle = forwardRef<any, ToggleProps>(
  (
    {
      variant = "default",
      size = "default",
      onPress,
      defaultPressed = false,
      disabled = false,
      label,
      style,
    },
    ref
  ) => {
    const [isOn, setIsOn] = useState(defaultPressed);

    const handlePress = () => {
      const newState = !isOn;
      setIsOn(newState);
      onPress?.(newState);
    };

    return (
      <Pressable
        ref={ref}
        onPress={handlePress}
        disabled={disabled}
        style={({ pressed }) => [
          styles.base,
          size === "sm" && styles.sm,
          size === "default" && styles.md,
          size === "lg" && styles.lg,
          variant === "outline" ? styles.outline : styles.variantDefault,
          isOn && styles.onState,
          disabled && styles.disabled,
          pressed && !disabled && styles.pressed,
          style,
        ]}
      >
        {label && (
          <Text
            style={[
              styles.text,
              isOn && styles.textOn,
              disabled && styles.textDisabled,
            ]}
          >
            {label}
          </Text>
        )}
      </Pressable>
    );
  }
);

Toggle.displayName = "Toggle";

const styles = StyleSheet.create({
  base: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 0,
    backgroundColor: "transparent",
  },
  variantDefault: {
    backgroundColor: "transparent",
  },
  outline: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "transparent",
  },
  onState: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    color: "#333",
    fontSize: 14,
    fontWeight: "500",
  },
  textOn: {
    color: "#fff",
  },
  textDisabled: {
    color: "#999",
  },
  sm: {
    height: 36,
    paddingHorizontal: 10,
  },
  md: {
    height: 40,
    paddingHorizontal: 12,
  },
  lg: {
    height: 48,
    paddingHorizontal: 16,
  },
});

export default Toggle;
