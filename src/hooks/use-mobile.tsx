import * as React from "react";
import { Platform, useWindowDimensions } from "react-native";

const MOBILE_BREAKPOINT = 768;

/**
 * Cross-platform hook: works in both React (web) and React Native (Expo).
 * Returns true if device width < MOBILE_BREAKPOINT or is a native mobile platform.
 */
export function useIsMobile() {
  const { width } = useWindowDimensions();
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    // In React Native, treat iOS and Android as mobile by default
    if (Platform.OS === "ios" || Platform.OS === "android") {
      setIsMobile(true);
    } else {
      // For web, detect based on window width
      setIsMobile(width < MOBILE_BREAKPOINT);
    }
  }, [width]);

  return isMobile;
}
