import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";

const screenWidth = Dimensions.get("window").width;

export const DropdownMenu = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export const DropdownMenuTrigger = ({
  onOpen,
  children,
}: {
  onOpen: () => void;
  children: React.ReactNode;
}) => (
  <Pressable onPress={onOpen}>
    {typeof children === "string" ? (
      <Text style={styles.triggerText}>{children}</Text>
    ) : (
      children
    )}
  </Pressable>
);

export const DropdownMenuContent = ({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="none">
      <Pressable style={styles.overlay} onPress={onClose} />
      <Animated.View style={[styles.menuContainer, { opacity: fadeAnim }]}>
        {children}
      </Animated.View>
    </Modal>
  );
};

export const DropdownMenuItem = ({
  onSelect,
  children,
}: {
  onSelect?: () => void;
  children: React.ReactNode;
}) => (
  <TouchableOpacity onPress={onSelect} style={styles.menuItem}>
    {typeof children === "string" ? (
      <Text style={styles.menuItemText}>{children}</Text>
    ) : (
      children
    )}
  </TouchableOpacity>
);

export const DropdownMenuLabel = ({
  children,
}: {
  children: React.ReactNode;
}) => <Text style={styles.label}>{children}</Text>;

export const DropdownMenuSeparator = () => <View style={styles.separator} />;

export const DropdownMenuShortcut = ({
  children,
}: {
  children: React.ReactNode;
}) => <Text style={styles.shortcut}>{children}</Text>;

// Not functional in native context, but exported for structure
export const DropdownMenuGroup = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
export const DropdownMenuSub = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
export const DropdownMenuPortal = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
export const DropdownMenuRadioGroup = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
export const DropdownMenuCheckboxItem = DropdownMenuItem;
export const DropdownMenuRadioItem = DropdownMenuItem;
export const DropdownMenuSubTrigger = DropdownMenuItem;
export const DropdownMenuSubContent = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  menuContainer: {
    position: "absolute",
    top: 100,
    left: screenWidth * 0.1,
    width: screenWidth * 0.8,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  menuItemText: {
    fontSize: 16,
    color: "#333",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    paddingHorizontal: 16,
    paddingVertical: 6,
    color: "#555",
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 4,
  },
  shortcut: {
    fontSize: 12,
    color: "#999",
    marginLeft: "auto",
  },
  triggerText: {
    fontSize: 16,
    color: "#007AFF",
  },
});
