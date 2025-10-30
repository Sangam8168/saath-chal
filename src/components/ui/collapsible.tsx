import React, { useState, useRef, useEffect } from "react";
import { View, Pressable, Animated, LayoutChangeEvent } from "react-native";

interface CollapsibleProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

interface CollapsibleTriggerProps {
  onPress?: () => void;
  children?: React.ReactNode;
}

interface CollapsibleContentProps {
  children?: React.ReactNode;
  expanded?: boolean;
}

const CollapsibleTrigger: React.FC<CollapsibleTriggerProps> = ({ onPress, children }) => {
  return <Pressable onPress={onPress}>{children}</Pressable>;
};

const CollapsibleContent: React.FC<CollapsibleContentProps> = ({ children, expanded = false }) => {
  const [contentHeight, setContentHeight] = useState(0);
  const animation = useRef(new Animated.Value(expanded ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: expanded ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [expanded]);

  const onLayout = (e: LayoutChangeEvent) => {
    setContentHeight(e.nativeEvent.layout.height);
  };

  const height = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight],
  });

  return (
    <Animated.View style={{ overflow: "hidden", height }}>
      <View onLayout={onLayout}>{children}</View>
    </Animated.View>
  );
};

const Collapsible: React.FC<CollapsibleProps> = ({ open = false, onOpenChange, children }) => {
  const [isOpen, setIsOpen] = useState(open);

  const toggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    onOpenChange?.(newState);
  };

  return (
    <>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        if (child.type === CollapsibleTrigger) {
          return React.cloneElement(child, { onPress: toggle });
        }

        if (child.type === CollapsibleContent) {
          return React.cloneElement(child, { expanded: isOpen });
        }

        return child;
      })}
    </>
  );
};

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
