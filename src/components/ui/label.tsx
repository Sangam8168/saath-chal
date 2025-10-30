import React, { forwardRef } from "react";
import { Text, TextProps, StyleSheet } from "react-native";

interface LabelProps extends TextProps {
  disabled?: boolean;
}

export const Label = forwardRef<Text, LabelProps>(
  ({ style, disabled, ...props }, ref) => {
    return (
      <Text
        ref={ref}
        style={[
          styles.label,
          disabled && styles.disabled,
          style,
        ]}
        {...props}
      />
    );
  }
);

Label.displayName = "Label";

const styles = StyleSheet.create({
  label: {
    fontSize: 14, // text-sm
    fontWeight: "500", // font-medium
    lineHeight: 18, // leading-none
    color: "#111827", // text color (default foreground)
  },
  disabled: {
    opacity: 0.7,
  },
});

export default Label;
