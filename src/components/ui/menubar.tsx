import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Check, Circle, ChevronRight } from "lucide-react-native";

interface MenubarItemProps {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  checked?: boolean;
  submenu?: { label: string; onPress?: () => void }[];
}

export const Menubar: React.FC<{ items: MenubarItemProps[] }> = ({ items }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setOpen(true)} style={styles.trigger}>
        <Text style={styles.triggerText}>Menu</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.menu}>
            <ScrollView>
              {items.map((item, index) => (
                <Pressable
                  key={index}
                  disabled={item.disabled}
                  onPress={() => {
                    item.onPress?.();
                    setOpen(false);
                  }}
                  style={({ pressed }) => [
                    styles.menuItem,
                    pressed && styles.menuItemPressed,
                    item.disabled && styles.disabled,
                  ]}
                >
                  {item.checked && (
                    <Check size={16} color="#2563eb" style={{ marginRight: 8 }} />
                  )}
                  <Text style={styles.menuText}>{item.label}</Text>
                  {item.submenu && (
                    <ChevronRight size={14} color="#6b7280" style={{ marginLeft: "auto" }} />
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 4,
    backgroundColor: "#fff",
  },
  trigger: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#f9fafb",
  },
  triggerText: {
    fontSize: 14,
    fontWeight: "500",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  menu: {
    width: 200,
    maxHeight: 300,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  menuItemPressed: {
    backgroundColor: "#e5e7eb",
  },
  disabled: {
    opacity: 0.5,
  },
  menuText: {
    fontSize: 14,
  },
});

export default Menubar;
