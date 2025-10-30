import * as React from "react";
import { View, Text } from "react-native"; // ✅ added this
// removed web-specific imports like class-variance-authority and cn (not available in RN)

// --- Keeping the rest same as your structure ---
const alertVariants = {
  default: {
    backgroundColor: "#fff",
  },
  destructive: {
    backgroundColor: "#f8d7da",
  },
};

const Alert = React.forwardRef(
  ({ className, variant = "default", ...props }: any, ref) => (
    <View
      ref={ref}
      style={[
        { borderRadius: 8, borderWidth: 1, padding: 16 },
        alertVariants[variant],
      ]}
      {...props}
    />
  )
);
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef(({ className, ...props }: any, ref) => (
  <Text
    ref={ref}
    style={{ fontWeight: "600", fontSize: 16, marginBottom: 4 }}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef(
  ({ className, ...props }: any, ref) => (
    <Text
      ref={ref}
      style={{ fontSize: 14, lineHeight: 20 }}
      {...props}
    />
  )
);
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
