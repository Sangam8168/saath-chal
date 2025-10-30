import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";

interface TabsProps {
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

interface TabsListProps {
  children: React.ReactNode;
  style?: any;
}

interface TabsTriggerProps {
  value: string;
  label: string;
  activeValue: string;
  onPress: (value: string) => void;
}

interface TabsContentProps {
  value: string;
  activeValue: string;
  children: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({ defaultValue, onValueChange, children }) => {
  const [value, setValue] = useState(defaultValue || "");

  const handleChange = (val: string) => {
    setValue(val);
    onValueChange?.(val);
  };

  // Inject activeValue + onPress into children
  const enhancedChildren = React.Children.map(children, (child: any) => {
    if (child.type.displayName === "TabsList") {
      return React.cloneElement(child, { activeValue: value, onPress: handleChange });
    }
    if (child.type.displayName === "TabsContent") {
      return React.cloneElement(child, { activeValue: value });
    }
    return child;
  });

  return <View>{enhancedChildren}</View>;
};

export const TabsList: React.FC<
  TabsListProps & { activeValue?: string; onPress?: (value: string) => void }
> = ({ children, style, activeValue, onPress }) => {
  const enhancedChildren = React.Children.map(children, (child: any) =>
    React.cloneElement(child, { activeValue, onPress }),
  );

  return <View style={[styles.list, style]}>{enhancedChildren}</View>;
};
TabsList.displayName = "TabsList";

export const TabsTrigger: React.FC<
  Omit<TabsTriggerProps, "activeValue" | "onPress"> & {
    activeValue?: string;
    onPress?: (value: string) => void;
  }
> = ({ value, label, activeValue, onPress }) => {
  const isActive = value === activeValue;
  return (
    <Pressable
      onPress={() => onPress?.(value)}
      style={[styles.trigger, isActive && styles.triggerActive]}
    >
      <Text style={[styles.triggerText, isActive && styles.triggerTextActive]}>{label}</Text>
    </Pressable>
  );
};
TabsTrigger.displayName = "TabsTrigger";

export const TabsContent: React.FC<TabsContentProps> = ({ value, activeValue, children }) => {
  if (value !== activeValue) return null;
  return <View style={styles.content}>{children}</View>;
};
TabsContent.displayName = "TabsContent";

const styles = StyleSheet.create({
  list: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f4f4",
    borderRadius: 8,
    padding: 4,
    marginBottom: 8,
  },
  trigger: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  triggerActive: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  triggerText: {
    fontSize: 14,
    color: "#666",
  },
  triggerTextActive: {
    color: "#000",
    fontWeight: "600",
  },
  content: {
    marginTop: 8,
  },
});
