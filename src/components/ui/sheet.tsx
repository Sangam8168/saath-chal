import React, { useRef, useEffect, useState } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { X } from "lucide-react-native"; // use lucide-react-native for Expo


const { width, height } = Dimensions.get("window");

type SheetSide = "top" | "bottom" | "left" | "right";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: SheetSide;
  children?: React.ReactNode;
}

export const Sheet: React.FC<SheetProps> = ({
  open,
  onOpenChange,
  side = "right",
  children,
}) => {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }
  }, [open]);

  const translateStyle: any = {
    transform: [
      side === "left"
        ? ({
            translateX: slideAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [-width, 0],
            }),
          } as any)
        : side === "right"
        ? ({
            translateX: slideAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [width, 0],
            }),
          } as any)
        : side === "top"
        ? ({
            translateY: slideAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [-height, 0],
            }),
          } as any)
        : ({
            translateY: slideAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [height, 0],
            }),
          } as any),
    ],
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <Pressable
        style={styles.overlay}
        onPress={() => onOpenChange(false)}
      />

      <Animated.View
        style={[
          styles.sheet,
          sheetSideStyle(side),
          translateStyle,
        ]}
      >
        <TouchableOpacity
          onPress={() => onOpenChange(false)}
          style={styles.closeButton}
        >
          <X color="#999" size={20} />
        </TouchableOpacity>

        <View style={styles.content}>{children}</View>
      </Animated.View>
    </Modal>
  );
};

const sheetSideStyle = (side: SheetSide) => {
  switch (side) {
    case "left":
      return { top: 0, bottom: 0, left: 0, width: width * 0.75 };
    case "right":
      return { top: 0, bottom: 0, right: 0, width: width * 0.75 };
    case "top":
      return { top: 0, left: 0, right: 0, height: height * 0.4 };
    case "bottom":
      return { bottom: 0, left: 0, right: 0, height: height * 0.4 };
    default:
      return {};
  }
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    position: "absolute",
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    padding: 16,
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: 8,
  },
  content: {
    flex: 1,
    marginTop: 24,
  },
});
