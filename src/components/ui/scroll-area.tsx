import React from "react";
import { ScrollView, View, StyleSheet, ViewStyle } from "react-native";

interface ScrollAreaProps {
  children: React.ReactNode;
  style?: ViewStyle;
  horizontal?: boolean;
  showsScrollIndicator?: boolean;
}

export const ScrollArea: React.FC<ScrollAreaProps> = ({
  children,
  style,
  horizontal = false,
  showsScrollIndicator = true,
}) => {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal={horizontal}
        showsVerticalScrollIndicator={showsScrollIndicator && !horizontal}
        showsHorizontalScrollIndicator={showsScrollIndicator && horizontal}
        contentContainerStyle={styles.scrollContent}
      >
        {children}
      </ScrollView>
    </View>
  );
};

export const ScrollBar = () => null; // No need in React Native — handled natively

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 8,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
