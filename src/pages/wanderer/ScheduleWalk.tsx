// ScheduleWalk.tsx
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Button, Card, HelperText, RadioButton } from "react-native-paper";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import { format } from "date-fns";

export default function ScheduleWalk() {
  const navigation = useNavigation<any>();

  const [date, setDate] = useState<Date | undefined>();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [formData, setFormData] = useState({
    location: "",
    time: "",
    duration: "30",
    pace: "moderate",
  });
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!date || !formData.location || !formData.time) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    alert(`Walk scheduled for ${format(date, "PPP")} at ${formData.time}`);
    setTimeout(() => navigation.navigate("WandererDashboard"), 1500);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Schedule a Walk</Text>
      </View>

      {/* Info Card */}
      <Card style={styles.infoCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Plan Ahead</Text>
          <Text style={styles.cardSubtitle}>
            Schedule walks up to 30 days in advance
          </Text>
        </Card.Content>
      </Card>

      {/* Date Picker */}
      <Text style={styles.label}>Select Date</Text>
      <Button
        mode="outlined"
        onPress={() => setShowDatePicker(true)}
        style={styles.inputButton}
      >
        {date ? format(date, "PPP") : "Pick a date"}
      </Button>
      {showDatePicker && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display="default"
          onChange={(_, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}

      {/* Time Picker */}
      <Text style={styles.label}>Select Time</Text>
      <Button
        mode="outlined"
        onPress={() => setShowTimePicker(true)}
        style={styles.inputButton}
      >
        {formData.time || "Pick a time"}
      </Button>
      {showTimePicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          is24Hour={true}
          display="default"
          onChange={(_, selectedTime) => {
            setShowTimePicker(false);
            if (selectedTime) {
              const timeStr = format(selectedTime, "HH:mm");
              setFormData({ ...formData, time: timeStr });
            }
          }}
        />
      )}

      {/* Location Input */}
      <Text style={styles.label}>Pick-up Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your location"
        value={formData.location}
        onChangeText={(text) => setFormData({ ...formData, location: text })}
      />

      {/* Duration */}
      <Text style={styles.label}>Walk Duration (minutes)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={formData.duration}
        onChangeText={(val) => setFormData({ ...formData, duration: val })}
      />

      {/* Pace Selection */}
      <Text style={styles.label}>Walking Pace</Text>
      <RadioButton.Group
        onValueChange={(value) => setFormData({ ...formData, pace: value })}
        value={formData.pace}
      >
        <View style={styles.radioRow}>
          <RadioButton value="slow" />
          <Text>Slow & Leisurely</Text>
        </View>
        <View style={styles.radioRow}>
          <RadioButton value="moderate" />
          <Text>Moderate</Text>
        </View>
        <View style={styles.radioRow}>
          <RadioButton value="brisk" />
          <Text>Brisk & Active</Text>
        </View>
      </RadioButton.Group>

      {/* Price Info */}
      <Card style={styles.priceCard}>
        <Card.Content>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Estimated Cost</Text>
            <Text style={styles.priceValue}>₹{parseInt(formData.duration) * 5}</Text>
          </View>
          <Text style={styles.priceNote}>
            ₹5 per minute · 25% goes to wellness initiatives
          </Text>
        </Card.Content>
      </Card>

      {/* Submit Button */}
      <Button mode="contained" onPress={handleSubmit} style={styles.submitBtn}>
        Schedule Walk
      </Button>

      <HelperText type="error" visible={!!error}>
        {error}
      </HelperText>

      <Text style={styles.footerText}>
        You can cancel or modify your scheduled walk up to 2 hours before the start time.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  backText: { fontSize: 24, marginRight: 10 },
  title: { fontSize: 20, fontWeight: "bold" },
  infoCard: { marginBottom: 16, backgroundColor: "#f0f6ff" },
  cardTitle: { fontWeight: "600", fontSize: 16 },
  cardSubtitle: { fontSize: 13, color: "#555" },
  label: { fontWeight: "600", marginTop: 16, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  inputButton: {
    borderRadius: 8,
    borderColor: "#ccc",
    borderWidth: 1,
  },
  radioRow: { flexDirection: "row", alignItems: "center" },
  priceCard: { marginTop: 16, backgroundColor: "#f8f8f8" },
  priceRow: { flexDirection: "row", justifyContent: "space-between" },
  priceLabel: { color: "#666" },
  priceValue: { fontWeight: "bold", fontSize: 20, color: "#2b8a3e" },
  priceNote: { fontSize: 12, color: "#777", marginTop: 4 },
  submitBtn: { marginTop: 20, paddingVertical: 6 },
  footerText: {
    textAlign: "center",
    fontSize: 12,
    color: "#888",
    marginTop: 10,
    marginBottom: 20,
  },
});
