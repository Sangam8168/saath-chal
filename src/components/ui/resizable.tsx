import React, { useState } from "react";
import {
  View,
  StyleSheet,
  PanResponder,
  LayoutChangeEvent,
  ViewStyle,
} from "react-native";

interface ResizablePanelGroupProps {
  vertical?: boolean;
  children: React.ReactNode[];
  style?: ViewStyle;
}

export const ResizablePanelGroup: React.FC<ResizablePanelGroupProps> = ({
  vertical = false,
  children,
  style,
}) => {
  const [sizes, setSizes] = useState([0.5, 0.5]); // 50–50 split by default
  const [containerSize, setContainerSize] = useState(0);

  const handleLayout = (e: LayoutChangeEvent) => {
    const size = vertical ? e.nativeEvent.layout.height : e.nativeEvent.layout.width;
    setContainerSize(size);
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gesture) => {
      if (containerSize === 0) return;
      const delta = vertical ? gesture.dy : gesture.dx;
      const newFirst = Math.max(0.1, Math.min(0.9, (sizes[0] * containerSize + delta) / containerSize));
      setSizes([newFirst, 1 - newFirst]);
    },
  });

  const firstStyle: ViewStyle = vertical
    ? { flex: sizes[0], width: "100%" }
    : { flex: sizes[0], height: "100%" };
  const secondStyle: ViewStyle = vertical
    ? { flex: sizes[1], width: "100%" }
    : { flex: sizes[1], height: "100%" };
  const handleStyle: ViewStyle = vertical
    ? styles.handleVertical
    : styles.handleHorizontal;

  return (
    <View
      style={[styles.container, vertical ? styles.column : styles.row, style]}
      onLayout={handleLayout}
    >
      <View style={firstStyle}>{children[0]}</View>
      <View {...panResponder.panHandlers} style={handleStyle} />
      <View style={secondStyle}>{children[1]}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
  },
  column: {
    flexDirection: "column",
  },
  handleHorizontal: {
    width: 8,
    backgroundColor: "#d4d4d4",
  },
  handleVertical: {
    height: 8,
    backgroundColor: "#d4d4d4",
  },
});
