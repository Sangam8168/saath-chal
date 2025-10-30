import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { X } from "lucide-react-native";

export const Dialog = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export const DialogTrigger = ({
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

export const DialogPortal = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const DialogOverlay = ({ onClose }: { onClose: () => void }) => (
  <Pressable style={styles.overlay} onPress={onClose} />
);

export const DialogContent = ({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => (
  <Modal
    transparent
    animationType="fade"
    visible={visible}
    onRequestClose={onClose}
  >
    <View style={styles.centeredView}>
      <View style={styles.modalView}>
        {children}
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <X size={20} color="#555" />
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

export const DialogHeader = ({
  children,
}: {
  children: React.ReactNode;
}) => <View style={styles.header}>{children}</View>;

export const DialogFooter = ({
  children,
}: {
  children: React.ReactNode;
}) => <View style={styles.footer}>{children}</View>;

export const DialogTitle = ({
  children,
}: {
  children: React.ReactNode;
}) => <Text style={styles.title}>{children}</Text>;

export const DialogDescription = ({
  children,
}: {
  children: React.ReactNode;
}) => <Text style={styles.description}>{children}</Text>;

export const DialogClose = ({
  onPress,
  children,
}: {
  onPress: () => void;
  children?: React.ReactNode;
}) => (
  <TouchableOpacity onPress={onPress} style={styles.closeButtonAlt}>
    {children || <Text style={styles.closeText}>Close</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalView: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  header: {
    marginBottom: 12,
    alignItems: "center",
  },
  footer: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
  },
  triggerText: {
    fontSize: 16,
    color: "#007AFF",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 5,
  },
  closeButtonAlt: {
    marginTop: 10,
  },
  closeText: {
    color: "#007AFF",
    fontWeight: "500",
  },
});
