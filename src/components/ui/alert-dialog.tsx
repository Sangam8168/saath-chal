import * as React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const AlertDialog = ({ children, ...props }: any) => <>{children}</>;
const AlertDialogTrigger = ({ children, ...props }: any) => <>{children}</>;
const AlertDialogPortal = ({ children }: any) => <>{children}</>;

const AlertDialogOverlay = React.forwardRef<View, any>(({ style, ...props }, ref) => (
  <View ref={ref} style={[styles.overlay, style]} {...props} />
));
AlertDialogOverlay.displayName = "AlertDialogOverlay";

const AlertDialogContent = React.forwardRef<View, any>(({ style, ...props }, ref) => (
  <Modal transparent animationType="fade" {...props}>
    <View style={styles.overlay}>
      <View ref={ref} style={[styles.content, style]} {...props} />
    </View>
  </Modal>
));
AlertDialogContent.displayName = "AlertDialogContent";

const AlertDialogHeader = ({ style, ...props }: any) => (
  <View style={[styles.header, style]} {...props} />
);
AlertDialogHeader.displayName = "AlertDialogHeader";

const AlertDialogFooter = ({ style, ...props }: any) => (
  <View style={[styles.footer, style]} {...props} />
);
AlertDialogFooter.displayName = "AlertDialogFooter";

const AlertDialogTitle = React.forwardRef<Text, any>(({ style, ...props }, ref) => (
  <Text ref={ref} style={[styles.title, style]} {...props} />
));
AlertDialogTitle.displayName = "AlertDialogTitle";

const AlertDialogDescription = React.forwardRef<Text, any>(({ style, ...props }, ref) => (
  <Text ref={ref} style={[styles.description, style]} {...props} />
));
AlertDialogDescription.displayName = "AlertDialogDescription";

const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof TouchableOpacity>,
  any
>(({ style, ...props }, ref) => (
  <TouchableOpacity ref={ref} style={[styles.actionButton, style]} {...props} />
));
AlertDialogAction.displayName = "AlertDialogAction";

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof TouchableOpacity>,
  any
>(({ style, ...props }, ref) => (
  <TouchableOpacity ref={ref} style={[styles.cancelButton, style]} {...props} />
));
AlertDialogCancel.displayName = "AlertDialogCancel";

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 20,
    width: "85%",
  },
  header: {
    marginBottom: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  actionButton: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 6,
    marginLeft: 10,
  },
  cancelButton: {
    borderColor: "#2563EB",
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
  },
});
