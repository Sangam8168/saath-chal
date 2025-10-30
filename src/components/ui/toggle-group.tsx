import React, { createContext, useContext, useState } from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";

type Variant = "default" | "outline";
type Size = "default" | "sm" | "lg";

interface ToggleGroupContextValue {
  variant: Variant;
  size: Size;
  value: string[];
  onChange: (val: string) => void;
  type: "single" | "multiple";
}

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

interface ToggleGroupProps {
  variant?: Variant;
  size?: Size;
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (val: string[]) => void;
  children: React.ReactNode;
}

export const ToggleGroup: React.FC<ToggleGroupProps> = ({
  variant = "default",
  size = "default",
  type = "single",
  value,
  defaultValue = [],
  onValueChange,
  children,
}) => {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const currentValue = value ?? internalValue;

  const handleChange = (val: string) => {
    let updated: string[];

    if (type === "single") {
      updated = currentValue.includes(val) ? [] : [val];
    } else {
      updated = currentValue.includes(val)
        ? currentValue.filter((v) => v !== val)
        : [...currentValue, val];
    }

    setInternalValue(updated);
    onValueChange?.(updated);
  };

  return (
    <ToggleGroupContext.Provider
      value={{ variant, size, value: currentValue, onChange: handleChange, type }}
    >
      <View style={styles.group}>{children}</View>
    </ToggleGroupContext.Provider>
  );
};

interface ToggleGroupItemProps {
  value: string;
  label: string;
  variant?: Variant;
  size?: Size;
}

export const ToggleGroupItem: React.FC<ToggleGroupItemProps> = ({
  value,
  label,
  variant,
  size,
}) => {
  const context = useContext(ToggleGroupContext);
  if (!context) {
    throw new Error("ToggleGroupItem must be used within a ToggleGroup");
  }

  const { value: selected, onChange, variant: ctxVariant, size: ctxSize } = context;
  const isSelected = selected.includes(value);

  const finalVariant = variant || ctxVariant;
  const finalSize = size || ctxSize;

  return (
    <Pressable
      onPress={() => onChange(value)}
      style={[
        styles.item,
        finalVariant === "outline" ? styles.outline : styles.default,
        isSelected && styles.active,
        finalSize === "sm" && styles.small,
        finalSize === "lg" && styles.large,
      ]}
    >
      <Text style={[styles.text, isSelected && styles.activeText]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  group: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  item: {
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#f8f9fa",
    marginHorizontal: 4,
  },
  default: {
    backgroundColor: "#f8f9fa",
  },
  outline: {
    backgroundColor: "transparent",
    borderColor: "#999",
  },
  active: {
    backgroundColor: "#007aff",
    borderColor: "#007aff",
  },
  text: {
    color: "#333",
    fontSize: 14,
  },
  activeText: {
    color: "#fff",
  },
  small: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  large: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});

export default ToggleGroup;
