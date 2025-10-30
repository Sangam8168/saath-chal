// Toaster.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { useToast } from "./Toast";
import { ToastItem } from "./ToastItem";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <View style={styles.container}>
      {toasts.map(({ id, title, description, variant }) => (
        <ToastItem
          key={id}
          id={id}
          title={title}
          description={description}
          variant={variant}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    zIndex: 100,
    flexDirection: "column",
  },
});
