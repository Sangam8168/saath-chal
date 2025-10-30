// Button.tsx
import * as React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
  TouchableOpacityProps,
  View,
} from "react-native";

type Variant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
  | "success"
  | "gradient"
  | "warm";

type Size = "default" | "sm" | "lg" | "icon";

export interface ButtonProps extends TouchableOpacityProps {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
  title?: string;
  textStyle?: TextStyle | TextStyle[];
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
}

const Button = React.forwardRef<View, ButtonProps>(
  ({ variant = "default", size = "default", asChild = false, title, children, style, textStyle, disabled, onPress, ...rest }, ref) => {
    const variantStyle = VARIANT_STYLES[variant] ?? VARIANT_STYLES.default;
    const sizeStyle = SIZE_STYLES[size] ?? SIZE_STYLES.default;

    const handlePress = (e: GestureResponderEvent) => {
      if (disabled) return;
      onPress?.(e);
    };

    // ✅ Safe asChild handling — type cast to any to prevent TS overload errors
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<any>;
      return React.cloneElement(child, {
        ...rest,
        ref,
        style: [styles.base, variantStyle, sizeStyle, style, child.props?.style],
        onPress: handlePress,
      });
    }

    return (
      <TouchableOpacity
        ref={ref as any}
        activeOpacity={0.85}
        style={[styles.base, variantStyle, sizeStyle, style, disabled && styles.disabled]}
        disabled={disabled}
        onPress={handlePress}
        {...rest}
      >
        {typeof children === "string" || title ? (
          <Text style={[styles.text, textStyle]}>{title || children}</Text>
        ) : (
          children
        )}
      </TouchableOpacity>
    );
  },
);

Button.displayName = "Button";

export { Button };

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  text: {
    color: "#fff",
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.6,
  },
});

const VARIANT_STYLES: Record<Variant, ViewStyle> = {
  default: { backgroundColor: "#2563EB" },
  destructive: { backgroundColor: "#DC2626" },
  outline: { backgroundColor: "transparent", borderWidth: 2, borderColor: "#2563EB" },
  secondary: { backgroundColor: "#6B7280" },
  ghost: { backgroundColor: "transparent" },
  link: { backgroundColor: "transparent" },
  success: { backgroundColor: "#16A34A" },
  gradient: { backgroundColor: "#4f46e5" },
  warm: { backgroundColor: "#f97316" },
};

const SIZE_STYLES: Record<Size, ViewStyle> = {
  default: { height: 44, paddingHorizontal: 16 },
  sm: { height: 36, paddingHorizontal: 12 },
  lg: { height: 56, paddingHorizontal: 24 },
  icon: { width: 44, height: 44, borderRadius: 22, paddingHorizontal: 0 },
};
