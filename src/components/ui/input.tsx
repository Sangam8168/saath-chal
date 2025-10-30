import React, { forwardRef } from "react";
import { TextInput, TextInputProps, StyleSheet, View } from "react-native";

export const Input = forwardRef<TextInput, TextInputProps>(
  ({ style, ...props }, ref) => {
    return (
      <View style={styles.wrapper}>
        <TextInput
          ref={ref}
          style={[styles.input, style]}
          placeholderTextColor="#9ca3af" // muted-foreground
          {...props}
        />
      </View>
    );
  }
);

Input.displayName = "Input";

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  input: {
    height: 40,
    width: "100%",
    borderWidth: 1,
    borderColor: "#d1d5db", // border-input
    backgroundColor: "#fff", // bg-background
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#111827", // text-foreground
  },
});

export default Input;
