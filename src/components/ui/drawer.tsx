import React, { useState, useRef, useEffect } from "react";
import {
  Animated,
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const screenHeight = Dimensions.get("window").height;

export const Drawer = ({
  children,
  shouldScaleBackground = true,
}: {
  children: React.ReactNode;
  shouldScaleBackground?: boolean;
}) => {
  return <>{children}</>;
};

export const DrawerTrigger = ({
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

export const DrawerPortal = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const DrawerOverlay = ({
  onClose,
}: {
  onClose: () => void;
}) => <Pressable style={styles.overlay} onPress={onClose} />;

export const DrawerContent = ({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => {
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: screenHeight,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="none">
      <View style={styles.modalContainer}>
        <Pressable style={styles.overlay} onPress={onClose} />
        <Animated.View
          style={[
            styles.drawerContent,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.handle} />
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
};

export const DrawerHeader = ({
  children,
}: {
  children: React.ReactNode;
}) => <View style={styles.header}>{children}</View>;

export const DrawerFooter = ({
  children,
}: {
  children: React.ReactNode;
}) => <View style={styles.footer}>{children}</View>;

export const DrawerTitle = ({
  children,
}: {
  children: React.ReactNode;
}) => <Text style={styles.title}>{children}</Text>;

export const DrawerDescription = ({
  children,
}: {
  children: React.ReactNode;
}) => <Text style={styles.description}>{children}</Text>;

export const DrawerClose = ({
  onPress,
  children,
}: {
  onPress: () => void;
  children?: React.ReactNode;
}) => (
  <TouchableOpacity onPress={onPress} style={styles.closeButton}>
    {children || <Text style={styles.closeText}>Close</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  drawerContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 6,
    elevation: 10,
  },
  handle: {
    width: 100,
    height: 4,
    backgroundColor: "#ccc",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 10,
  },
  header: {
    alignItems: "center",
    marginBottom: 8,
  },
  footer: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },
  closeButton: {
    marginTop: 10,
    alignSelf: "center",
  },
  closeText: {
    color: "#007AFF",
    fontWeight: "500",
  },
  triggerText: {
    color: "#007AFF",
    fontSize: 16,
  },
});
