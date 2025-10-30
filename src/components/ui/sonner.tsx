import React from "react";
import { useColorScheme } from "react-native";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";

export const Toaster = () => {
  const scheme = useColorScheme(); // "light" | "dark"

  return (
    <Toast
      position="top"
      topOffset={60}
      config={{
        success: (props) => (
          <BaseToast
            {...props}
            style={{
              borderLeftColor: "#4ade80", // green
              backgroundColor: scheme === "dark" ? "#1e1e1e" : "#fff",
              borderRadius: 10,
              borderWidth: 1,
              borderColor: scheme === "dark" ? "#333" : "#ddd",
            }}
            text1Style={{
              color: scheme === "dark" ? "#fff" : "#000",
              fontWeight: "600",
            }}
            text2Style={{
              color: scheme === "dark" ? "#ccc" : "#333",
            }}
          />
        ),
        error: (props) => (
          <ErrorToast
            {...props}
            style={{
              borderLeftColor: "#ef4444", // red
              backgroundColor: scheme === "dark" ? "#1e1e1e" : "#fff",
              borderRadius: 10,
              borderWidth: 1,
              borderColor: scheme === "dark" ? "#333" : "#ddd",
            }}
            text1Style={{
              color: scheme === "dark" ? "#fff" : "#000",
              fontWeight: "600",
            }}
            text2Style={{
              color: scheme === "dark" ? "#ccc" : "#333",
            }}
          />
        ),
      }}
    />
  );
};

// Toast helper (like `toast.success()` from Sonner)
export const toast = {
  success: (message: string, description?: string) =>
    Toast.show({
      type: "success",
      text1: message,
      text2: description,
    }),
  error: (message: string, description?: string) =>
    Toast.show({
      type: "error",
      text1: message,
      text2: description,
    }),
};
