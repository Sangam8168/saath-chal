import * as React from "react";
import { View, Image, Text, ViewStyle, ImageStyle, TextStyle } from "react-native";

interface AvatarProps {
  style?: ViewStyle;
  children?: React.ReactNode;
}

interface AvatarImageProps {
  source: any;
  style?: ImageStyle;
}

interface AvatarFallbackProps {
  style?: ViewStyle;
  children?: React.ReactNode;
}

const Avatar = React.forwardRef<View, AvatarProps>(({ style, ...props }, ref) => (
  <View
    ref={ref}
    style={[
      {
        height: 40,
        width: 40,
        borderRadius: 20,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
      },
      style,
    ]}
    {...props}
  />
));
Avatar.displayName = "Avatar";

const AvatarImage = React.forwardRef<Image, AvatarImageProps>(({ source, style, ...props }, ref) => (
  <Image
    ref={ref}
    source={source}
    style={[{ height: "100%", width: "100%", aspectRatio: 1 }, style]}
    {...props}
  />
));
AvatarImage.displayName = "AvatarImage";

const AvatarFallback = React.forwardRef<View, AvatarFallbackProps>(({ children, style, ...props }, ref) => (
  <View
    ref={ref}
    style={[
      {
        height: "100%",
        width: "100%",
        borderRadius: 9999,
        backgroundColor: "#e5e7eb",
        alignItems: "center",
        justifyContent: "center",
      },
      style,
    ]}
    {...props}
  >
    <Text>{children}</Text>
  </View>
));
AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarImage, AvatarFallback };
