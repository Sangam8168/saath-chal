import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Pressable,
  ScrollView,
  Modal,
  Animated,
  TextInput,
  GestureResponderEvent,
} from "react-native";
import { X, PanelLeft } from "lucide-react-native";

/**
 * SidebarNative.tsx
 * Converted from web React -> React Native (Expo)
 *
 * Single-file replacement for the Sidebar components and small UI primitives used by it.
 */

/* ----------------------------- Utilities / Hooks ---------------------------- */

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export function useIsMobile(breakpoint = 768) {
  // mobile if width < breakpoint
  const [isMobile, setIsMobile] = React.useState(SCREEN_WIDTH < breakpoint);

  React.useEffect(() => {
    const onChange = ({ window }: { window: { width: number } }) => {
      setIsMobile(window.width < breakpoint);
    };
    const sub = Dimensions.addEventListener?.("change", onChange);
    return () => {
      if (sub?.remove) sub.remove();
      else Dimensions.removeEventListener?.("change", onChange);
    };
  }, [breakpoint]);

  return isMobile;
}

/* --------------------------------- Simple UI --------------------------------- */
/* Minimal, local replacements for Button, Input, Separator, Tooltip, Skeleton, Sheet */

type ButtonProps = {
  children?: React.ReactNode;
  onPress?: (e: GestureResponderEvent) => void;
  variant?: "ghost" | "default" | "icon";
  size?: "icon" | "default";
  style?: any;
  accessibilityLabel?: string;
};

export const Button: React.FC<ButtonProps> = ({ children, onPress, style, accessibilityLabel }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]} accessibilityLabel={accessibilityLabel}>
      {children}
    </TouchableOpacity>
  );
};

type InputProps = {
  value?: string;
  onChangeText?: (t: string) => void;
  placeholder?: string;
  style?: any;
};

export const Input: React.FC<InputProps> = ({ value, onChangeText, placeholder, style }) => {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      style={[styles.input, style]}
      placeholderTextColor="#9ca3af"
    />
  );
};

export const Separator: React.FC<{ vertical?: boolean; style?: any }> = ({ vertical = false, style }) => (
  <View style={[vertical ? styles.separatorV : styles.separatorH, style]} />
);

export const Skeleton: React.FC<{ style?: any }> = ({ style }) => <View style={[styles.skeleton, style]} />;

/** Tooltip placeholders — simple wrapper: shows children and (optionally) content on press */
export const Tooltip: React.FC<{ children: React.ReactNode; content?: React.ReactNode }> = ({
  children,
  content,
}) => {
  const [open, setOpen] = React.useState(false);
  return (
    <View>
      <TouchableOpacity onPress={() => setOpen((v) => !v)}>{children}</TouchableOpacity>
      {open && content && <View style={styles.tooltip}>{content}</View>}
    </View>
  );
};

/* ------------------------------- Simple Sheet --------------------------------
   Re-using sheet implementation: modal sliding from side
------------------------------------------------------------------------------ */

type SheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "left" | "right" | "top" | "bottom";
  children?: React.ReactNode;
  widthPercent?: number; // for left/right
  heightPercent?: number; // for top/bottom
};

export const Sheet: React.FC<SheetProps> = ({
  open,
  onOpenChange,
  children,
  side = "right",
  widthPercent = 0.75,
  heightPercent = 0.4,
}) => {
  const anim = React.useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = React.useState(open);

  React.useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.timing(anim, { toValue: 1, duration: 250, useNativeDriver: true }).start();
    } else {
      Animated.timing(anim, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => setVisible(false));
    }
  }, [open]);

  const translateStyle: any = (() => {
    if (side === "left") {
      return { transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [-SCREEN_WIDTH, 0] }) }] };
    }
    if (side === "right") {
      return { transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [SCREEN_WIDTH, 0] }) }] };
    }
    if (side === "top") {
      return { transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-SCREEN_HEIGHT, 0] }) }] };
    }
    return { transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [SCREEN_HEIGHT, 0] }) }] };
  })();

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={() => onOpenChange(false)}>
      <Pressable style={styles.overlay} onPress={() => onOpenChange(false)} />
      <Animated.View
        style={[
          styles.sheetBase,
          (side === "left" || side === "right") && {
            top: 0,
            bottom: 0,
            [side]: 0,
            width: SCREEN_WIDTH * widthPercent,
            borderTopLeftRadius: side === "right" ? 16 : 0,
            borderBottomLeftRadius: side === "right" ? 16 : 0,
          },
          (side === "top" || side === "bottom") && {
            left: 0,
            right: 0,
            [side]: 0,
            height: SCREEN_HEIGHT * heightPercent,
          },
          translateStyle,
        ]}
      >
        <TouchableOpacity style={styles.sheetClose} onPress={() => onOpenChange(false)}>
          <X color="#6b7280" size={20} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>{children}</View>
      </Animated.View>
    </Modal>
  );
};

/* ----------------------------- Sidebar Context ------------------------------- */

type SidebarContextType = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (v: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (v: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextType | null>(null);

export function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used inside SidebarProvider");
  return ctx;
}

type SidebarProviderProps = {
  children?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  style?: any;
};

export const SidebarProvider = React.forwardRef<any, SidebarProviderProps>(
  ({ children, defaultOpen = true, open: openProp, onOpenChange, style }, ref) => {
    const isMobile = useIsMobile();
    const [openMobile, setOpenMobile] = React.useState(false);

    const [innerOpen, setInnerOpen] = React.useState(defaultOpen);
    const open = openProp ?? innerOpen;
    const setOpen = React.useCallback(
      (v: boolean) => {
        if (onOpenChange) onOpenChange(v);
        else setInnerOpen(v);
      },
      [onOpenChange],
    );

    const toggleSidebar = React.useCallback(() => {
      if (isMobile) setOpenMobile((s) => !s);
      else setOpen((s) => !s);
    }, [isMobile]);

    const state = open ? "expanded" : "collapsed";

    const ctxValue = React.useMemo(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }),
      [state, open, setOpen, isMobile, openMobile],
    );

    return (
      <SidebarContext.Provider value={ctxValue}>
        <View ref={ref} style={[styles.provider, style]}>
          {children}
        </View>
      </SidebarContext.Provider>
    );
  },
);

SidebarProvider.displayName = "SidebarProvider";

/* ------------------------------- Sidebar UI --------------------------------- */

/**
 * Sidebar: behaves differently on mobile vs tablet/large screens:
 * - If isMobile => uses Sheet (modal drawer)
 * - Else => fixed left/right column
 */

type SidebarProps = {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  children?: React.ReactNode;
  style?: any;
};

export const Sidebar = React.forwardRef<any, SidebarProps>(({ side = "left", variant = "sidebar", collapsible = "offcanvas", children, style }, ref) => {
  const { isMobile, state, openMobile, setOpenMobile, open } = useSidebar();

  if (collapsible === "none") {
    // static sidebar
    return (
      <View ref={ref} style={[styles.sidebarStatic, style]}>
        {children}
      </View>
    );
  }

  // Mobile: show as sheet
  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} side={side}>
        <View style={[styles.sidebarMobileContent]}>{children}</View>
      </Sheet>
    );
  }

  // Desktop/tablet: fixed column (simulate with fixed width)
  return (
    <View ref={ref} style={[styles.sidebarFixedContainer, style]}>
      <View style={[styles.sidebarFixedContent, side === "right" && { right: 0 }, side === "left" && { left: 0 }]}>
        {children}
      </View>
    </View>
  );
});
Sidebar.displayName = "Sidebar";

/* --------------------------- Sidebar subcomponents -------------------------- */

export const SidebarTrigger = React.forwardRef<any, { style?: any; children?: React.ReactNode }>(
  ({ style, children }, ref) => {
    const { toggleSidebar } = useSidebar();
    return (
      <TouchableOpacity ref={ref} onPress={toggleSidebar} style={[styles.trigger, style]}>
        {children ?? <PanelLeft color="#111827" size={18} />}
      </TouchableOpacity>
    );
  },
);
SidebarTrigger.displayName = "SidebarTrigger";

export const SidebarInset: React.FC<{ children?: React.ReactNode; style?: any }> = ({ children, style }) => {
  return <View style={[styles.inset, style]}>{children}</View>;
};

export const SidebarHeader = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(({ children, style }, ref) => {
  return (
    <View ref={ref} style={[styles.header, style]}>
      {children}
    </View>
  );
});

export const SidebarFooter = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(({ children, style }, ref) => {
  return (
    <View ref={ref} style={[styles.footer, style]}>
      {children}
    </View>
  );
});

export const SidebarInput = React.forwardRef<any, InputProps>(({ style, ...props }, ref) => {
  return <Input ref={ref} style={[styles.inputSidebar, style]} {...props} />;
});

export const SidebarContent = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(
  ({ children, style }, ref) => {
    return (
      <ScrollView ref={ref} style={[styles.content, style]} contentContainerStyle={{ padding: 8 }}>
        {children}
      </ScrollView>
    );
  },
);
SidebarContent.displayName = "SidebarContent";

export const SidebarGroup = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(({ children, style }, ref) => {
  return (
    <View ref={ref} style={[styles.group, style]}>
      {children}
    </View>
  );
});
SidebarGroup.displayName = "SidebarGroup";

export const SidebarGroupLabel = React.forwardRef<any, { children?: React.ReactNode; style?: any; asChild?: boolean }>(
  ({ children, style }, ref) => {
    return (
      <View ref={ref} style={[styles.groupLabel, style]}>
        <Text style={styles.groupLabelText}>{children}</Text>
      </View>
    );
  },
);
SidebarGroupLabel.displayName = "SidebarGroupLabel";

export const SidebarMenu = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(({ children, style }, ref) => {
  return (
    <View ref={ref} style={[styles.menu, style]}>
      {children}
    </View>
  );
});
SidebarMenu.displayName = "SidebarMenu";

export const SidebarMenuItem = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(({ children, style }, ref) => {
  return (
    <View ref={ref} style={[styles.menuItem, style]}>
      {children}
    </View>
  );
});
SidebarMenuItem.displayName = "SidebarMenuItem";

/** Menu button that can render label and optional icon (children) */
type SidebarMenuButtonProps = {
  children?: React.ReactNode;
  onPress?: () => void;
  isActive?: boolean;
  style?: any;
  label?: string;
  tooltip?: string;
};

export const SidebarMenuButton = React.forwardRef<any, SidebarMenuButtonProps>(({ children, onPress, isActive, style, label, tooltip }, ref) => {
  return (
    <TouchableOpacity ref={ref} onPress={onPress} style={[styles.menuButton, isActive && styles.menuButtonActive, style]}>
      <View style={styles.menuButtonLeft}>{children}</View>
      {label && <Text numberOfLines={1} style={[styles.menuButtonLabel, isActive && styles.menuButtonLabelActive]}>{label}</Text>}
    </TouchableOpacity>
  );
});
SidebarMenuButton.displayName = "SidebarMenuButton";

export const SidebarMenuAction = React.forwardRef<any, { children?: React.ReactNode; onPress?: () => void; style?: any }>(
  ({ children, onPress, style }, ref) => {
    return (
      <TouchableOpacity ref={ref} onPress={onPress} style={[styles.menuAction, style]}>
        {children}
      </TouchableOpacity>
    );
  },
);
SidebarMenuAction.displayName = "SidebarMenuAction";

export const SidebarMenuBadge = React.forwardRef<any, { children?: React.ReactNode; style?: any }>(({ children, style }, ref) => (
  <View ref={ref} style={[styles.menuBadge, style]}>
    <Text style={styles.menuBadgeText}>{children}</Text>
  </View>
));
SidebarMenuBadge.displayName = "SidebarMenuBadge";

export const SidebarMenuSkeleton = React.forwardRef<any, { showIcon?: boolean; style?: any }>(({ showIcon = false, style }, ref) => {
  const width = `${Math.floor(Math.random() * 40) + 50}%`;
  return (
    <View ref={ref} style={[styles.menuSkeleton, style]}>
      {showIcon && <Skeleton style={{ width: 20, height: 20, borderRadius: 6 }} />}
      <Skeleton style={{ height: 12, width }} />
    </View>
  );
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

export const SidebarSeparator = React.forwardRef<any, { vertical?: boolean; style?: any }>(({ vertical = false, style }, ref) => (
  <Separator ref={ref} vertical={vertical} style={style} />
));
SidebarSeparator.displayName = "SidebarSeparator";

/* ------------------------------- Stylesheet -------------------------------- */

const styles = StyleSheet.create({
  provider: {
    flex: 1,
  },
  // sidebar static (non-collapsible)
  sidebarStatic: {
    width: 256,
    backgroundColor: "#0f172a",
    padding: 8,
  },
  // sidebar fixed container
  sidebarFixedContainer: {
    width: 256,
  },
  sidebarFixedContent: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 256,
    backgroundColor: "#0b1220",
    padding: 8,
    borderRightWidth: 1,
    borderRightColor: "#11182720",
  },
  // mobile sheet content inside sheet
  sidebarMobileContent: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 8,
  },
  trigger: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  inset: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 8,
  },
  footer: {
    padding: 8,
  },
  inputSidebar: {
    height: 36,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 8,
    borderRadius: 8,
    color: "#111827",
  },
  content: {
    flex: 1,
  },
  group: {
    paddingVertical: 4,
  },
  groupLabel: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  groupLabelText: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "600",
  },
  menu: {
    paddingVertical: 4,
  },
  menuItem: {
    marginVertical: 2,
  },
  menuButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  menuButtonActive: {
    backgroundColor: "#e6f0ff",
  },
  menuButtonLeft: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  menuButtonLabel: {
    marginLeft: 8,
    color: "#111827",
    flex: 1,
  },
  menuButtonLabelActive: {
    color: "#0b61ff",
    fontWeight: "700",
  },
  menuAction: {
    position: "absolute",
    right: 8,
    top: 8,
    padding: 6,
    borderRadius: 6,
  },
  menuBadge: {
    position: "absolute",
    right: 8,
    top: 8,
    backgroundColor: "#111827",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  menuBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  menuSkeleton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  /* simple primitives */
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#11182708",
  },
  input: {
    borderColor: "#e5e7eb",
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    color: "#111827",
  },
  separatorH: {
    height: 1,
    backgroundColor: "#e5e7eb",
    width: "100%",
  },
  separatorV: {
    width: 1,
    backgroundColor: "#e5e7eb",
    height: "100%",
  },
  skeleton: {
    backgroundColor: "#e5e7eb",
    height: 12,
    borderRadius: 6,
    minWidth: 40,
  },

  /* tooltip */
  tooltip: {
    position: "absolute",
    top: 32,
    left: 0,
    padding: 8,
    backgroundColor: "#111827",
    borderRadius: 6,
    zIndex: 1000,
  },

  /* sheet */
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  sheetBase: {
    position: "absolute",
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10,
  },
  sheetClose: {
    position: "absolute",
    right: 8,
    top: 8,
    padding: 6,
    zIndex: 10,
  },
});

export default {
  Sidebar,
  SidebarProvider,
  useSidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSkeleton,
  SidebarSeparator,
};
