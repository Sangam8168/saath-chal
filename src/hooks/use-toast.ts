import Toast from "react-native-toast-message";

type ToastType = "success" | "error" | "info";

export function useToast() {
  const show = (message: string, type: ToastType = "info") => {
    Toast.show({
      type,
      text1: message,
      position: "top",
      visibilityTime: 3000,
    });
  };

  const success = (message: string) => show(message, "success");
  const error = (message: string) => show(message, "error");
  const info = (message: string) => show(message, "info");

  return { show, success, error, info };
}

export const toast = {
  show: (message: string, type: ToastType = "info") => {
    Toast.show({
      type,
      text1: message,
      position: "top",
      visibilityTime: 3000,
    });
  },
  success: (message: string) =>
    Toast.show({ type: "success", text1: message, position: "top", visibilityTime: 3000 }),
  error: (message: string) =>
    Toast.show({ type: "error", text1: message, position: "top", visibilityTime: 3000 }),
  info: (message: string) =>
    Toast.show({ type: "info", text1: message, position: "top", visibilityTime: 3000 }),
};
