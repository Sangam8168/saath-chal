import React, { useState, useRef } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Popover from "react-native-popover-view";

export function HoverCard({ triggerText, content }) {
  const [visible, setVisible] = useState(false);
  const touchableRef = useRef(null);

  return (
    <View>
      <TouchableOpacity
        ref={touchableRef}
        onPress={() => setVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={{ color: "#007aff", fontWeight: "500" }}>{triggerText}</Text>
      </TouchableOpacity>

      <Popover
        from={touchableRef}
        isVisible={visible}
        onRequestClose={() => setVisible(false)}
        backgroundStyle={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      >
        <View
          style={{
            width: 250,
            padding: 12,
            borderRadius: 10,
            backgroundColor: "#fff",
            shadowColor: "#000",
            shadowOpacity: 0.15,
            shadowRadius: 8,
          }}
        >
          {content || <Text>Popover content here</Text>}
        </View>
      </Popover>
    </View>
  );
}
