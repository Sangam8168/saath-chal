import React, { forwardRef } from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";

export interface TextareaProps extends TextInputProps {}

export const Textarea = forwardRef<TextInput, TextareaProps>(
  ({ style, ...props }, ref) => {
    return (
      <TextInput
        ref={ref}
        multiline
        textAlignVertical="top"
        placeholderTextColor="#9ca3af" // muted foreground color
        style={[styles.textarea, style]}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

const styles = StyleSheet.create({
  textarea: {
    minHeight: 80,
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db", // similar to border-input
    backgroundColor: "#ffffff", // background
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: "#111827",
  },
});
