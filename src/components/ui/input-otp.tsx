import React, { useRef, useState } from "react";
import { View, TextInput, Text, TouchableOpacity } from "react-native";
import { Dot } from "lucide-react-native";

export function InputOTP({
  length = 6,
  onChange,
  value,
}: {
  length?: number;
  value?: string;
  onChange?: (val: string) => void;
}) {
  const [otp, setOtp] = useState(value || "");
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    let newOtp = otp.split("");
    newOtp[index] = text.slice(-1); // only last char
    const joined = newOtp.join("");
    setOtp(joined);
    onChange?.(joined);

    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (index: number) => {
    if (!otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      {Array.from({ length }).map((_, i) => (
        <TouchableOpacity key={i} activeOpacity={1}>
          <TextInput
            ref={(r) => {
              inputs.current[i] = r;
            }}
            value={otp[i] || ""}
            onChangeText={(t) => handleChange(t, i)}
            onKeyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") handleBackspace(i);
            }}
            maxLength={1}
            keyboardType="number-pad"
            textAlign="center"
            style={{
              width: 48,
              height: 48,
              borderWidth: 1,
              borderColor: "#ccc",
              borderRadius: 8,
              fontSize: 18,
              color: "#000",
            }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

export function InputOTPGroup({ children }: { children: React.ReactNode }) {
  return <View style={{ flexDirection: "row", alignItems: "center" }}>{children}</View>;
}

export function InputOTPSlot({
  char,
  isActive,
}: {
  char?: string;
  isActive?: boolean;
}) {
  return (
    <View
      style={{
        width: 40,
        height: 48,
        borderWidth: 1,
        borderColor: isActive ? "#007aff" : "#ccc",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
      }}
    >
      <Text style={{ fontSize: 18 }}>{char}</Text>
    </View>
  );
}

export function InputOTPSeparator() {
  return (
    <View style={{ marginHorizontal: 4 }}>
      <Dot size={18} color="#aaa" />
    </View>
  );
}
