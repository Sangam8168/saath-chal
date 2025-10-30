import * as React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ChevronRight, MoreHorizontal } from "lucide-react-native";

// ---- Breadcrumb Container ----
const Breadcrumb = React.forwardRef<View, React.ComponentProps<typeof View>>(
  ({ children, ...props }, ref) => (
    <View ref={ref} {...props}>
      {children}
    </View>
  )
);
Breadcrumb.displayName = "Breadcrumb";


// ---- Breadcrumb List ----
const BreadcrumbList = React.forwardRef<View, React.ComponentProps<typeof View>>(
  ({ style, children, ...props }, ref) => (
    <View ref={ref} style={[styles.list, style]} {...props}>
      {children}
    </View>
  )
);
BreadcrumbList.displayName = "BreadcrumbList";

// ---- Breadcrumb Item ----
const BreadcrumbItem = React.forwardRef<View, React.ComponentProps<typeof View>>(
  ({ style, children, ...props }, ref) => (
    <View ref={ref} style={[styles.item, style]} {...props}>
      {children}
    </View>
  )
);
BreadcrumbItem.displayName = "BreadcrumbItem";

// ---- Breadcrumb Link ----
const BreadcrumbLink = React.forwardRef<
  typeof TouchableOpacity,
  React.ComponentProps<typeof TouchableOpacity>
>(({ children, ...props }, ref) => (
  <TouchableOpacity ref={ref as any} {...props}>
    <Text style={styles.link}>{children}</Text>
  </TouchableOpacity>
));
BreadcrumbLink.displayName = "BreadcrumbLink";

// ---- Breadcrumb Page ----
const BreadcrumbPage = React.forwardRef<Text, React.ComponentProps<typeof Text>>(
  ({ children, style, ...props }, ref) => (
    <Text ref={ref} style={[styles.page, style]} {...props}>
      {children}
    </Text>
  )
);
BreadcrumbPage.displayName = "BreadcrumbPage";

// ---- Breadcrumb Separator ----
const BreadcrumbSeparator = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.separator}>{children ?? <ChevronRight size={16} color="#666" />}</View>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

// ---- Breadcrumb Ellipsis ----
const BreadcrumbEllipsis = ({ style }: { style?: any }) => (
  <View style={[styles.ellipsis, style]}>
    <MoreHorizontal size={16} color="#666" />
  </View>
);
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};

const styles = StyleSheet.create({
  list: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
  link: {
    color: "#2563EB",
    fontSize: 14,
  },
  page: {
    color: "#000",
    fontSize: 14,
    fontWeight: "500",
  },
  separator: {
    marginHorizontal: 4,
  },
  ellipsis: {
    height: 36,
    width: 36,
    alignItems: "center",
    justifyContent: "center",
  },
});
