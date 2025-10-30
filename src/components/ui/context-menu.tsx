import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Check, ChevronRight, Circle } from "lucide-react-native";

export const ContextMenu = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export const ContextMenuTrigger = ({
  title,
  onOpen,
}: {
  title: string;
  onOpen: () => void;
}) => (
  <Pressable onPress={onOpen} style={styles.trigger}>
    <Text style={styles.triggerText}>{title}</Text>
  </Pressable>
);

export const ContextMenuContent = ({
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
    visible={visible}
    animationType="fade"
    onRequestClose={onClose}
  >
    <Pressable style={styles.overlay} onPress={onClose}>
      <View style={styles.menu}>{children}</View>
    </Pressable>
  </Modal>
);

export const ContextMenuItem = ({
  title,
  onPress,
  disabled,
  inset,
  rightIcon,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  inset?: boolean;
  rightIcon?: React.ReactNode;
}) => (
  <TouchableOpacity
    disabled={disabled}
    onPress={onPress}
    style={[
      styles.item,
      inset && { paddingLeft: 24 },
      disabled && { opacity: 0.4 },
    ]}
  >
    <Text style={styles.itemText}>{title}</Text>
    {rightIcon && <View style={{ marginLeft: "auto" }}>{rightIcon}</View>}
  </TouchableOpacity>
);

export const ContextMenuCheckboxItem = ({
  title,
  checked,
  onPress,
}: {
  title: string;
  checked: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity onPress={onPress} style={styles.item}>
    <View style={styles.iconBox}>
      {checked && <Check size={14} color="#000" />}
    </View>
    <Text style={styles.itemText}>{title}</Text>
  </TouchableOpacity>
);

export const ContextMenuRadioItem = ({
  title,
  selected,
  onPress,
}: {
  title: string;
  selected: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity onPress={onPress} style={styles.item}>
    <View style={styles.iconBox}>
      {selected && <Circle size={10} color="#000" />}
    </View>
    <Text style={styles.itemText}>{title}</Text>
  </TouchableOpacity>
);

export const ContextMenuSeparator = () => <View style={styles.separator} />;

export const ContextMenuLabel = ({ text }: { text: string }) => (
  <Text style={styles.label}>{text}</Text>
);

export const ContextMenuShortcut = ({ text }: { text: string }) => (
  <Text style={styles.shortcut}>{text}</Text>
);

export const ContextMenuSubTrigger = ({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) => (
  <TouchableOpacity onPress={onPress} style={styles.item}>
    <Text style={styles.itemText}>{title}</Text>
    <ChevronRight size={14} color="#000" />
  </TouchableOpacity>
);

export const ContextMenuSubContent = ({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => (
  <Modal transparent visible={visible} animationType="fade">
    <Pressable style={styles.overlay} onPress={onClose}>
      <View style={styles.menu}>{children}</View>
    </Pressable>
  </Modal>
);

// Empty placeholders for API compatibility
export const ContextMenuPortal = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const ContextMenuGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const ContextMenuRadioGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const ContextMenuSub = ({ children }: { children: React.ReactNode }) => <>{children}</>;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  trigger: {
    padding: 10,
    backgroundColor: "#f3f3f3",
    borderRadius: 8,
  },
  triggerText: {
    fontSize: 16,
  },
  menu: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 4,
    minWidth: 180,
    elevation: 5,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  itemText: {
    fontSize: 14,
    color: "#000",
  },
  iconBox: {
    width: 20,
    alignItems: "center",
    marginRight: 8,
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    paddingHorizontal: 10,
    paddingVertical: 4,
    color: "#666",
  },
  shortcut: {
    fontSize: 11,
    color: "#888",
    marginLeft: "auto",
  },
});
