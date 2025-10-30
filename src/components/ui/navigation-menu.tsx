import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  LayoutAnimation,
} from "react-native";
import { ChevronDown } from "lucide-react-native";

interface NavItem {
  label: string;
  content?: React.ReactNode;
  onPress?: () => void;
}

export const NavigationMenu: React.FC<{ items: NavItem[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={index} style={styles.itemContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.trigger,
              pressed && styles.triggerPressed,
            ]}
            onPress={() => {
              if (item.content) toggle(index);
              else item.onPress?.();
            }}
          >
            <Text style={styles.label}>{item.label}</Text>
            {item.content && (
              <Animated.View
                style={{
                  transform: [{ rotate: openIndex === index ? "180deg" : "0deg" }],
                }}
              >
                <ChevronDown size={16} color="#6b7280" />
              </Animated.View>
            )}
          </Pressable>

          {openIndex === index && item.content && (
            <View style={styles.content}>{item.content}</View>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 4,
  },
  itemContainer: {
    marginHorizontal: 6,
  },
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  triggerPressed: {
    backgroundColor: "#e5e7eb",
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
    marginRight: 6,
  },
  content: {
    marginTop: 6,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
});

export default NavigationMenu;
