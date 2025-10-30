import React, { useState } from "react";
import {
  View,
  Modal,
  Pressable,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";

interface PopoverProps {
  children: React.ReactNode;
}

interface PopoverContentProps {
  children?: React.ReactNode; // ✅ Made optional
  visible?: boolean;
  onClose?: () => void;
  align?: "center" | "left" | "right";
}

export const Popover: React.FC<PopoverProps> = ({ children }) => {
  return <>{children}</>;
};

export const PopoverTrigger: React.FC<{
  children: (props: { onPress: () => void }) => React.ReactNode;
}> = ({ children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      {children({ onPress: () => setVisible(true) })}
      {/* ✅ Provide children optional, so no TS error */}
      <PopoverContent visible={visible} onClose={() => setVisible(false)}>
        {/* You can add fallback UI here if desired */}
      </PopoverContent>
    </>
  );
};

export const PopoverContent: React.FC<PopoverContentProps> = ({
  children,
  visible = false,
  onClose,
  align = "center",
}) => {
  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <Pressable
            onPress={() => {}}
            style={[
              styles.content,
              align === "left" && { alignSelf: "flex-start" },
              align === "right" && { alignSelf: "flex-end" },
            ]}
          >
            {children}
          </Pressable>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: 280,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
});
