import * as React from "react";
import { View } from "react-native"; // ✅ added this

// Radix UI doesn't work in React Native, so we just replace it with a native wrapper
const AspectRatio = ({ ratio = 1, style, children, ...props }: any) => (
  <View
    style={[
      style,
      {
        aspectRatio: ratio, // ✅ React Native supports this prop natively
      },
    ]}
    {...props}
  >
    {children}
  </View>
);

export { AspectRatio };
