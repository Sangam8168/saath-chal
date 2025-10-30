import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Button, Card, Avatar, Badge } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import {
  MapPin,
  Clock,
  Star,
  Plus,
  History,
  User,
  Settings,
  AlertCircle,
} from "lucide-react-native";

export default function WandererDashboard() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<"home" | "history" | "profile">(
    "home"
  );
  const userName = "Guest";

  const upcomingWalks = [
    {
      id: 1,
      walker: "Sarah Johnson",
      rating: 4.9,
      date: "Today, 5:00 PM",
      duration: "30 mins",
      location: "Central Park",
    },
  ];

  const recentWalks = [
    { id: 1, walker: "Mike Chen", rating: 5.0, date: "Yesterday", duration: "45 mins" },
    { id: 2, walker: "Emma Davis", rating: 4.8, date: "2 days ago", duration: "30 mins" },
  ];

  const renderHomeTab = () => (
    <ScrollView contentContainerStyle={styles.content}>
      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("RequestWalk")}
          style={styles.bigButton}
        >
          <Plus size={28} />
          <Text style={styles.btnText}>Request Walk</Text>
        </Button>
        <Button
          mode="outlined"
          onPress={() => navigation.navigate("ScheduleWalk")}
          style={styles.bigButton}
        >
          <Clock size={28} />
          <Text style={styles.btnText}>Schedule Walk</Text>
        </Button>
      </View>

      {/* Upcoming Walks */}
      {upcomingWalks.length > 0 && (
        <View>
          <Text style={styles.sectionTitle}>Upcoming Walks</Text>
          {upcomingWalks.map((walk) => (
            <Card key={walk.id} style={styles.card}>
              <View style={styles.row}>
                <Avatar.Text
                  size={56}
                  label={walk.walker.split(" ").map((n) => n[0]).join("")}
                  style={styles.avatar}
                />
                <View style={{ flex: 1 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.walkerName}>{walk.walker}</Text>
                    <Badge style={styles.badge}>
                      <Star size={14} />
                      <Text>{walk.rating}</Text>
                    </Badge>
                  </View>
                  <Text style={styles.walkInfo}>
                    <Clock size={14} /> {walk.date} · {walk.duration}
                  </Text>
                  <Text style={styles.walkInfo}>
                    <MapPin size={14} /> {walk.location}
                  </Text>
                </View>
              </View>
              <View style={styles.rowBetween}>
                <Button
                  mode="contained"
                  style={styles.flexBtn}
                  onPress={() => navigation.navigate("WalkTracking", { id: walk.id })}
                >
                  Start Walk
                </Button>
                <Button mode="outlined" style={styles.flexBtn}>
                  Cancel
                </Button>
              </View>
            </Card>
          ))}
        </View>
      )}

      {/* Recent Walks */}
      <Text style={styles.sectionTitle}>Recent Walks</Text>
      {recentWalks.map((walk) => (
        <Card key={walk.id} style={styles.card}>
          <View style={styles.row}>
            <Avatar.Text
              size={48}
              label={walk.walker.split(" ").map((n) => n[0]).join("")}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.walkerName}>{walk.walker}</Text>
                <Badge style={styles.badge}>
                  <Star size={14} />
                  <Text>{walk.rating}</Text>
                </Badge>
              </View>
              <Text style={styles.walkInfo}>
                {walk.date} · {walk.duration}
              </Text>
            </View>
          </View>
        </Card>
      ))}

      {/* Safety Notice */}
      <Card style={styles.noticeCard}>
        <View style={styles.row}>
          <AlertCircle color="#e67e22" size={22} />
          <View style={{ marginLeft: 8, flex: 1 }}>
            <Text style={styles.noticeTitle}>Safety First</Text>
            <Text style={styles.noticeText}>
              All walkers are verified. Use the SOS button during walks if you
              need help.
            </Text>
          </View>
        </View>
      </Card>
    </ScrollView>
  );

  const renderHistoryTab = () => (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Walk History</Text>
      {recentWalks.map((walk) => (
        <Card key={walk.id} style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.row}>
              <Avatar.Text
                size={44}
                label={walk.walker.split(" ").map((n) => n[0]).join("")}
              />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.walkerName}>{walk.walker}</Text>
                <Text style={styles.walkInfo}>{walk.date}</Text>
              </View>
            </View>
            <Badge style={styles.badge}>
              <Star size={14} />
              <Text>{walk.rating}</Text>
            </Badge>
          </View>
          <Text style={styles.walkInfo}>Duration: {walk.duration}</Text>
        </Card>
      ))}
    </ScrollView>
  );

  const renderProfileTab = () => (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Profile</Text>
      <Card style={styles.profileCard}>
        <View style={styles.profileCenter}>
          <Avatar.Text size={96} label={userName[0]} />
          <Text style={styles.userName}>{userName}</Text>
          <Badge style={styles.badge}>Wanderer</Badge>
        </View>
        <Button
          mode="outlined"
          icon={() => <User size={18} />}
          style={styles.profileBtn}
        >
          Edit Profile
        </Button>
        <Button
          mode="outlined"
          icon={() => <Settings size={18} />}
          style={styles.profileBtn}
        >
          Preferences
        </Button>
        <Button
          mode="outlined"
          textColor="red"
          style={styles.profileBtn}
          onPress={() => {
            Alert.alert("Logged out", "You have been logged out successfully.");
            navigation.navigate("Login");
          }}
        >
          Logout
        </Button>
      </Card>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.row}>
          <Image
            source={require("../assets/logo-icon.png")}
            style={styles.logo}
          />
          <View>
            <Text style={styles.greeting}>Hello, {userName}!</Text>
            <Text style={styles.subText}>Ready for a walk?</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
          <Settings size={24} />
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      {activeTab === "home" && renderHomeTab()}
      {activeTab === "history" && renderHistoryTab()}
      {activeTab === "profile" && renderProfileTab()}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("home")}
        >
          <MapPin
            color={activeTab === "home" ? "#2e7d32" : "#555"}
            size={22}
          />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("history")}
        >
          <History
            color={activeTab === "history" ? "#2e7d32" : "#555"}
            size={22}
          />
          <Text style={styles.navLabel}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("profile")}
        >
          <User
            color={activeTab === "profile" ? "#2e7d32" : "#555"}
            size={22}
          />
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  logo: { width: 40, height: 40, marginRight: 8 },
  greeting: { fontSize: 18, fontWeight: "bold" },
  subText: { color: "#666" },
  content: { padding: 16, paddingBottom: 100 },
  quickActions: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  bigButton: { flex: 1, marginHorizontal: 4, paddingVertical: 20 },
  btnText: { marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
  card: { marginBottom: 12, padding: 12 },
  row: { flexDirection: "row", alignItems: "center" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  walkerName: { fontWeight: "600", fontSize: 16 },
  walkInfo: { fontSize: 13, color: "#666" },
  avatar: { backgroundColor: "#e3f2fd", marginRight: 10 },
  flexBtn: { flex: 1, marginHorizontal: 4 },
  badge: { flexDirection: "row", alignItems: "center", gap: 2 },
  noticeCard: { backgroundColor: "#fff8e1", padding: 12, marginTop: 16 },
  noticeTitle: { fontWeight: "bold" },
  noticeText: { fontSize: 13, color: "#555" },
  profileCard: { padding: 20 },
  profileCenter: { alignItems: "center", marginBottom: 20 },
  userName: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  profileBtn: { marginBottom: 10 },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    paddingVertical: 10,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: { alignItems: "center" },
  navLabel: { fontSize: 12, marginTop: 2 },
});
