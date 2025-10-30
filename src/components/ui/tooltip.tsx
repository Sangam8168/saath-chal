import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ViewStyle } from "react-native";
import Tooltip from "react-native-walkthrough-tooltip";

interface AppTooltipProps {
  text: string;
  children: React.ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  style?: ViewStyle;
}

export const AppTooltip: React.FC<AppTooltipProps> = ({
  text,
  children,
  placement = "top",
  style,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <Tooltip
      isVisible={visible}
      content={<Text style={styles.text}>{text}</Text>}
      placement={placement}
      onClose={() => setVisible(false)}
      backgroundColor="rgba(0,0,0,0.2)"
      contentStyle={styles.content}
    >
      <Pressable onPress={() => setVisible(true)} style={style}>
        {children}
      </Pressable>
    </Tooltip>
  );
};

const styles = StyleSheet.create({
  content: {
    backgroundColor: "#333",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  text: {
    color: "#fff",
    fontSize: 14,
  },
});
