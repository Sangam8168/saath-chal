import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Button, Card } from "react-native-paper";
import Slider from "@react-native-community/slider";
import Toast from "react-native-toast-message";
import { Feather as Icon } from "@expo/vector-icons";

export default function RequestWalk() {
  const navigation = useNavigation<any>();
  const [duration, setDuration] = useState(30);
  const [formData, setFormData] = useState({
    location: "",
    pace: "moderate",
    preferences: "",
  });

  const handleSubmit = () => {
    if (!formData.location) {
      Toast.show({
        type: "error",
        text1: "Location Required",
        text2: "Please enter your location to continue.",
      });
      return;
    }

    Toast.show({
      type: "info",
      text1: "Finding Walkers...",
      text2: "We're matching you with available walkers nearby.",
    });

    setTimeout(() => {
      Toast.show({
        type: "success",
        text1: "Walker Found!",
        text2: "Sarah Johnson is on her way to meet you.",
      });
      setTimeout(() => navigation.navigate("WalkTracking", { walkId: 1 }), 1500);
    }, 2000);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request a Walk</Text>
      </View>

      {/* Quick Request Card */}
      <Card style={styles.quickCard}>
        <View style={styles.quickHeader}>
          <View style={styles.iconContainer}>
            <Icon name="zap" size={24} color="#fff" />
          </View>
          <View>
            <Text style={styles.quickTitle}>Quick Request</Text>
            <Text style={styles.quickSubtitle}>
              Get matched instantly with nearby walkers
            </Text>
          </View>
        </View>
      </Card>

      {/* Location */}
      <View style={styles.section}>
        <Text style={styles.label}>Pick-up Location</Text>
        <TextInput
          placeholder="Enter your location or address"
          style={styles.input}
          value={formData.location}
          onChangeText={(text) => setFormData({ ...formData, location: text })}
        />
        <TouchableOpacity>
          <Text style={styles.link}>Use Current Location</Text>
        </TouchableOpacity>
      </View>

      {/* Duration */}
      <View style={styles.section}>
        <Text style={styles.label}>Walk Duration</Text>
        <Slider
          minimumValue={15}
          maximumValue={120}
          step={15}
          value={duration}
          onValueChange={setDuration}
          minimumTrackTintColor="#4f46e5"
          maximumTrackTintColor="#ccc"
        />
        <View style={styles.sliderLabels}>
          <Text style={styles.muted}>15 mins</Text>
          <Text style={styles.duration}>{duration} minutes</Text>
          <Text style={styles.muted}>2 hours</Text>
        </View>
      </View>

      {/* Pace */}
      <View style={styles.section}>
        <Text style={styles.label}>Walking Pace</Text>
        <View style={styles.paceOptions}>
          {["slow", "moderate", "brisk"].map((pace) => (
            <TouchableOpacity
              key={pace}
              style={[
                styles.paceButton,
                formData.pace === pace && styles.paceButtonActive,
              ]}
              onPress={() => setFormData({ ...formData, pace })}
            >
              <Text
                style={[
                  styles.paceText,
                  formData.pace === pace && styles.paceTextActive,
                ]}
              >
                {pace === "slow"
                  ? "Slow & Leisurely"
                  : pace === "moderate"
                  ? "Moderate"
                  : "Brisk & Active"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.label}>Additional Preferences (Optional)</Text>
        <TextInput
          placeholder="e.g., quiet walk, chatty companion, scenic route"
          style={styles.input}
          value={formData.preferences}
          onChangeText={(text) => setFormData({ ...formData, preferences: text })}
        />
      </View>

      {/* Pricing */}
      <Card style={styles.priceCard}>
        <View style={styles.priceRow}>
          <Text style={styles.muted}>Estimated Cost</Text>
          <Text style={styles.price}>₹{duration * 5}</Text>
        </View>
        <Text style={styles.mutedSmall}>
          ₹5 per minute · 25% goes to wellness initiatives
        </Text>
      </Card>

      {/* Submit */}
      <Button mode="contained" onPress={handleSubmit} style={styles.button}>
        Find Walker Now
      </Button>

      <Text style={styles.note}>
        You won't be charged until the walk is completed
      </Text>

      <Toast />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 16 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  quickCard: { padding: 16, marginBottom: 20, backgroundColor: "#4f46e5" },
  quickHeader: { flexDirection: "row", alignItems: "center" },
  iconContainer: {
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  quickTitle: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  quickSubtitle: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  section: { marginBottom: 20 },
  label: { fontWeight: "600", marginBottom: 6, color: "#111" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fff",
  },
  link: { color: "#4f46e5", marginTop: 6 },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  muted: { color: "#6b7280", fontSize: 12 },
  duration: { color: "#4f46e5", fontWeight: "bold", fontSize: 16 },
  paceOptions: { flexDirection: "row", gap: 8, marginTop: 6 },
  paceButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  paceButtonActive: { backgroundColor: "#4f46e5", borderColor: "#4f46e5" },
  paceText: { color: "#111" },
  paceTextActive: { color: "#fff" },
  priceCard: { padding: 16, backgroundColor: "#f3f4f6", marginBottom: 20 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  price: { fontWeight: "bold", fontSize: 18, color: "#10b981" },
  mutedSmall: { fontSize: 11, color: "#6b7280" },
  button: { borderRadius: 8, paddingVertical: 6, marginBottom: 10 },
  note: { textAlign: "center", color: "#6b7280", fontSize: 12, marginBottom: 30 },
});
