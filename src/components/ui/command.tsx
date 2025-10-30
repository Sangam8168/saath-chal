import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Search } from "lucide-react-native";

export const CommandDialog = ({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      <View style={styles.dialog}>{children}</View>
    </View>
  </Modal>
);

export const CommandInput = ({
  value,
  onChangeText,
  placeholder,
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}) => (
  <View style={styles.inputContainer}>
    <Search size={18} color="#888" style={{ marginRight: 8 }} />
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      placeholderTextColor="#999"
    />
  </View>
);

export const CommandList = ({ children }: { children: React.ReactNode }) => (
  <ScrollView
    style={styles.list}
    contentContainerStyle={{ paddingVertical: 6 }}
  >
    {children}
  </ScrollView>
);

export const CommandEmpty = ({ text }: { text?: string }) => (
  <View style={{ padding: 16 }}>
    <Text style={styles.emptyText}>{text || "No results found"}</Text>
  </View>
);

export const CommandGroup = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <View style={styles.group}>
    {title && <Text style={styles.groupTitle}>{title}</Text>}
    {children}
  </View>
);

export const CommandSeparator = () => (
  <View style={styles.separator} />
);

export const CommandItem = ({
  title,
  onPress,
  disabled,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={({ pressed }) => [
      styles.item,
      pressed && { backgroundColor: "#f0f0f0" },
      disabled && { opacity: 0.5 },
    ]}
  >
    <Text style={styles.itemText}>{title}</Text>
  </Pressable>
);

export const CommandShortcut = ({ text }: { text: string }) => (
  <Text style={styles.shortcut}>{text}</Text>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  dialog: {
    backgroundColor: "#fff",
    borderRadius: 10,
    width: "100%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 14,
    color: "#000",
  },
  list: {
    maxHeight: 300,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 14,
  },
  group: {
    paddingVertical: 6,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 4,
  },
  item: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  itemText: {
    fontSize: 14,
    color: "#000",
  },
  shortcut: {
    fontSize: 11,
    color: "#999",
    marginLeft: "auto",
  },
});
