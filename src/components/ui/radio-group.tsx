import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet, ViewStyle } from "react-native";

interface RadioGroupProps {
  value?: string;
  onValueChange?: (val: string) => void;
  children: React.ReactNode;
  style?: ViewStyle;
}

interface RadioGroupItemProps {
  value: string;
  selectedValue?: string;
  onSelect?: (val: string) => void;
  disabled?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  value,
  onValueChange,
  children,
  style,
}) => {
  const [selected, setSelected] = useState(value);

  const handleSelect = (val: string) => {
    setSelected(val);
    onValueChange?.(val);
  };

  // Inject props into children
  return (
    <View style={[styles.group, style]}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, {
              selectedValue: selected,
              onSelect: handleSelect,
            })
          : child
      )}
    </View>
  );
};

export const RadioGroupItem: React.FC<RadioGroupItemProps> = ({
  value,
  selectedValue,
  onSelect,
  disabled,
}) => {
  const selected = selectedValue === value;

  return (
    <TouchableOpacity
      onPress={() => !disabled && onSelect?.(value)}
      style={[styles.item, disabled && { opacity: 0.5 }]}
      activeOpacity={0.7}
    >
      <View style={[styles.outerCircle, selected && styles.outerCircleSelected]}>
        {selected && <View style={styles.innerCircle} />}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  group: {
    flexDirection: "column",
    gap: 8,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
  outerCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#2563eb", // Tailwind blue-600
    justifyContent: "center",
    alignItems: "center",
  },
  outerCircleSelected: {
    borderColor: "#3b82f6",
  },
  innerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#3b82f6",
  },
});
