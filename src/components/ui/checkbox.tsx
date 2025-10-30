import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { Check } from "lucide-react-native";

type CheckboxProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: object;
};

export const Checkbox = React.forwardRef<View, CheckboxProps>(
  ({ checked: checkedProp = false, onChange, disabled = false, style }, ref) => {
    const [checked, setChecked] = React.useState(checkedProp);

    const toggle = () => {
      if (disabled) return;
      const newValue = !checked;
      setChecked(newValue);
      onChange?.(newValue);
    };

    return (
      <Pressable
        ref={ref}
        onPress={toggle}
        disabled={disabled}
        style={({ pressed }) => [
          styles.box,
          checked && styles.checked,
          disabled && styles.disabled,
          pressed && { opacity: 0.7 },
          style,
        ]}
      >
        {checked && (
          <Check size={14} color="#fff" strokeWidth={3} />
        )}
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  box: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#2563EB", // primary
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  checked: {
    backgroundColor: "#2563EB", // primary fill
  },
  disabled: {
    opacity: 0.5,
  },
});
