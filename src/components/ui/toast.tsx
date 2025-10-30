// Toast.tsx
import React, { createContext, useContext, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { X } from "lucide-react-native";

type ToastVariant = "default" | "destructive";

interface ToastData {
  id: number;
  title?: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastContextType {
  show: (toast: Omit<ToastData, "id">) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const fadeAnim = new Animated.Value(0);

  const show = useCallback(
    (toast: Omit<ToastData, "id">) => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, ...toast }]);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();

      setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        });
      }, 3000);
    },
    [fadeAnim]
  );

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <View style={styles.viewport}>
        {toasts.map((toast) => (
          <Animated.View
            key={toast.id}
            style={[
              styles.toast,
              toast.variant === "destructive" ? styles.destructive : styles.default,
              { opacity: fadeAnim },
            ]}
          >
            <View style={{ flex: 1 }}>
              {toast.title && <Text style={styles.title}>{toast.title}</Text>}
              {toast.description && <Text style={styles.description}>{toast.description}</Text>}
            </View>
            <TouchableOpacity
              onPress={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            >
              <X color="#666" size={18} />
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
};

const styles = StyleSheet.create({
  viewport: {
    position: "absolute",
    bottom: 30,
    right: 20,
    left: 20,
    alignItems: "flex-end",
    zIndex: 100,
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    padding: 12,
    marginVertical: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    width: "100%",
  },
  default: {
    backgroundColor: "#fff",
    borderColor: "#ddd",
    borderWidth: 1,
  },
  destructive: {
    backgroundColor: "#fee2e2",
    borderColor: "#f87171",
    borderWidth: 1,
  },
  title: {
    fontWeight: "600",
    fontSize: 14,
    color: "#111827",
  },
  description: {
    fontSize: 13,
    color: "#4b5563",
    marginTop: 2,
  },
});
