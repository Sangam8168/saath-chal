import React, { useState, ReactNode } from "react";
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation, Platform, UIManager } from "react-native";
import { ChevronDown } from "lucide-react-native"; // React Native version of lucide-react icons

// Enable LayoutAnimation on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AccordionItemProps {
  title: string;
  children: ReactNode;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
  const [open, setOpen] = useState(false);

  const toggleAccordion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen(!open);
  };

  return (
    <View style={styles.item}>
      <TouchableOpacity style={styles.header} onPress={toggleAccordion} activeOpacity={0.8}>
        <Text style={styles.title}>{title}</Text>
        <ChevronDown
          size={20}
          style={{ transform: [{ rotate: open ? "180deg" : "0deg" }] }}
          color="#333"
        />
      </TouchableOpacity>

      {open && <View style={styles.content}>{children}</View>}
    </View>
  );
};

export const Accordion: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <View>{children}</View>;
};

const styles = StyleSheet.create({
  item: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    marginVertical: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    paddingVertical: 8,
  },
});
