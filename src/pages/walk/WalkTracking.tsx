import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Star, AlertCircle, Phone, MessageCircle, MapPin, Navigation, Clock } from "lucide-react-native";
import { useToast } from "@/hooks/use-toast";

const WalkTracking = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { toast } = useToast();

  const { walkId } = route.params || {};
  const [walkStatus, setWalkStatus] = useState<"waiting" | "active" | "completed">("waiting");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const walker = {
    name: "Sarah Johnson",
    rating: 4.9,
  };

  // Simulate progress & time during active walk
  useEffect(() => {
    if (walkStatus === "active") {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 1) {
            clearInterval(interval);
            setWalkStatus("completed");
            return 1;
          }
          return p + 0.02;
        });
        setDuration((d) => d + 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [walkStatus]);

  const handleStartWalk = () => {
    setWalkStatus("active");
    toast({
      title: "Walk Started!",
      description: "Enjoy your walk. Stay safe!",
    });
  };

  const handleEndWalk = () => {
    toast({
      title: "Walk Completed!",
      description: "Thank you for walking with us.",
    });
    setTimeout(() => {
      navigation.navigate("WalkRating", { walkId });
    }, 1500);
  };

  const handleSOS = () => {
    toast({
      title: "Emergency Alert Sent",
      description: "Your emergency contacts have been notified.",
      variant: "destructive",
    });
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // --- Walk Completed Screen ---
  if (walkStatus === "completed") {
    return (
      <View style={styles.center}>
        <View style={styles.card}>
          <View style={styles.starCircle}>
            <Star size={40} color="white" fill="gold" />
          </View>
          <Text style={styles.title}>Walk Completed!</Text>
          <Text style={styles.subtitle}>You walked for {formatTime(duration)}</Text>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate("WalkRating", { walkId })}
          >
            <Text style={styles.primaryBtnText}>Rate Your Experience</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // --- Main Tracking Screen ---
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <MapPin size={64} color="#3b82f6" />
        <Text style={{ color: "#666" }}>Tracking your walk...</Text>

        {walkStatus === "active" && (
          <View style={styles.timerBox}>
            <Clock size={18} color="#3b82f6" />
            <Text style={styles.timerText}>{formatTime(duration)}</Text>
            <Navigation size={18} color="#22c55e" style={{ marginLeft: 6 }} />
            <Text style={{ color: "#555" }}>Central Park</Text>
          </View>
        )}
      </View>

      {/* Walk Info Section */}
      <View style={styles.content}>
        {/* Walker Info */}
        <View style={styles.walkerInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {walker.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.walkerName}>{walker.name}</Text>
            <Text style={styles.ratingText}>⭐ {walker.rating} · Verified Walker</Text>
          </View>

          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity style={styles.iconBtn}>
              <Phone size={18} color="#2563eb" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <MessageCircle size={18} color="#2563eb" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Walk Progress Bar */}
        {walkStatus === "active" && (
          <View style={{ marginBottom: 16 }}>
            <Text style={{ marginBottom: 4, fontWeight: "500" }}>Walk Progress</Text>
            <View style={styles.progressBar}>
              <View
                style={[styles.progressFill, { width: `${progress * 100}%` }]}
              />
            </View>
            <Text style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>
              {Math.round(progress * 100)}% completed
            </Text>
          </View>
        )}

        {/* Status Boxes */}
        {walkStatus === "waiting" && (
          <View style={styles.infoBox}>
            <Text>
              <Text style={{ fontWeight: "bold" }}>{walker.name}</Text> is on the
              way. ETA: 5 minutes
            </Text>
          </View>
        )}

        {walkStatus === "active" && (
          <View style={[styles.infoBox, { backgroundColor: "#ecfccb", borderColor: "#a3e635" }]}>
            <Text>Walk in progress · Stay safe and enjoy!</Text>
          </View>
        )}

        {/* Action Buttons */}
        {walkStatus === "waiting" && (
          <TouchableOpacity style={styles.primaryBtn} onPress={handleStartWalk}>
            <Text style={styles.primaryBtnText}>Start Walk</Text>
          </TouchableOpacity>
        )}

        {walkStatus === "active" && (
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleEndWalk}>
            <Text style={styles.secondaryBtnText}>End Walk</Text>
          </TouchableOpacity>
        )}

        {/* SOS Button */}
        <TouchableOpacity style={styles.sosBtn} onPress={handleSOS}>
          <AlertCircle size={20} color="white" />
          <Text style={styles.sosText}>SOS Emergency</Text>
        </TouchableOpacity>

        {/* Safety Tips */}
        <View style={styles.safetyCard}>
          <AlertCircle size={18} color="#22c55e" />
          <View style={{ marginLeft: 8 }}>
            <Text style={{ fontWeight: "600" }}>Safety Tips</Text>
            <Text>• Stay in public areas</Text>
            <Text>• Keep your phone charged</Text>
            <Text>• Use SOS if you feel unsafe</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default WalkTracking;

// --- Styles ---
const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f9fafb" },
  card: { backgroundColor: "white", borderRadius: 16, padding: 24, alignItems: "center", width: "85%" },
  starCircle: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: "#facc15",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#666", marginBottom: 16 },
  primaryBtn: {
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryBtnText: { color: "white", fontWeight: "600", fontSize: 16 },
  secondaryBtn: {
    backgroundColor: "#e5e7eb",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  secondaryBtnText: { color: "#111827", fontWeight: "600", fontSize: 16 },
  sosBtn: {
    flexDirection: "row",
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    gap: 6,
  },
  sosText: { color: "white", fontWeight: "600" },
  mapContainer: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
  },
  timerBox: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  timerText: { fontWeight: "600", fontSize: 16, marginRight: 8 },
  content: { padding: 16 },
  walkerInfo: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 18, fontWeight: "700", color: "#1d4ed8" },
  walkerName: { fontSize: 18, fontWeight: "600" },
  ratingText: { color: "#6b7280", fontSize: 13 },
  iconBtn: { padding: 8, marginLeft: 4, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8 },
  infoBox: {
    padding: 12,
    backgroundColor: "#e0f2fe",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#bae6fd",
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#22c55e",
    borderRadius: 8,
  },
  safetyCard: {
    flexDirection: "row",
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
});
