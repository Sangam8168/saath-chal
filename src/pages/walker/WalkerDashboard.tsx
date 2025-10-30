import React, { useState } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { Button, Card, Avatar, Switch, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

export default function WalkerDashboard() {
  const navigation = useNavigation();
  const theme = useTheme();
  const [isOnline, setIsOnline] = useState(false);
  const [activeTab, setActiveTab] = useState<"requests" | "history" | "profile">(
    "requests"
  );

  const userName = "Walker";

  const showToast = (title: string, message: string) => {
    Toast.show({
      type: "info",
      text1: title,
      text2: message,
    });
  };

  const handleToggleOnline = (checked: boolean) => {
    setIsOnline(checked);
    showToast(
      checked ? "You're now online!" : "You're now offline",
      checked
        ? "You'll start receiving walk requests."
        : "You won't receive new walk requests."
    );
  };

  const pendingRequests = [
    {
      id: 1,
      wanderer: "John Smith",
      rating: 4.7,
      date: "Today, 3:00 PM",
      duration: "30 mins",
      location: "Central Park",
      distance: "1.2 km",
      earnings: "₹150",
    },
    {
      id: 2,
      wanderer: "Emily Brown",
      rating: 4.9,
      date: "Today, 5:30 PM",
      duration: "45 mins",
      location: "Riverside Walk",
      distance: "0.8 km",
      earnings: "₹225",
    },
  ];

  const completedWalks = [
    { id: 1, wanderer: "Sarah Wilson", rating: 5.0, date: "Yesterday", earnings: "₹150" },
    { id: 2, wanderer: "David Lee", rating: 4.8, date: "2 days ago", earnings: "₹225" },
  ];

  const handleAcceptRequest = (requestId: number) => {
    showToast("Walk Request Accepted!", "The wanderer has been notified.");
    navigation.navigate("WalkTracking" as never, { id: requestId } as never);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderColor: "#e0e0e0",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Image
            source={require("@/assets/logo-icon.png")}
            style={{ width: 40, height: 40 }}
          />
          <View>
            <Text style={{ fontWeight: "700", fontSize: 18 }}>Walker Dashboard</Text>
            <Text style={{ color: "#888" }}>{userName}</Text>
          </View>
        </View>
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 12, color: "#888" }}>Status</Text>
          <Switch value={isOnline} onValueChange={handleToggleOnline} />
          <Text style={{ fontSize: 12 }}>{isOnline ? "Online" : "Offline"}</Text>
        </View>
      </View>

      {/* Body */}
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 90 }}>
        {activeTab === "requests" && (
          <View>
            {/* Stats */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
              <Card style={{ flex: 1, marginRight: 5, padding: 12 }}>
                <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 16 }}>₹3,450</Text>
                <Text style={{ textAlign: "center", color: "#888", fontSize: 12 }}>This Week</Text>
              </Card>
              <Card style={{ flex: 1, marginHorizontal: 5, padding: 12 }}>
                <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 16 }}>4.9⭐</Text>
                <Text style={{ textAlign: "center", color: "#888", fontSize: 12 }}>Rating</Text>
              </Card>
              <Card style={{ flex: 1, marginLeft: 5, padding: 12 }}>
                <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 16 }}>23</Text>
                <Text style={{ textAlign: "center", color: "#888", fontSize: 12 }}>Total Walks</Text>
              </Card>
            </View>

            {/* Pending Requests */}
            <Text style={{ fontWeight: "700", fontSize: 18, marginBottom: 10 }}>
              Pending Requests {!isOnline && "(Go online to accept)"}
            </Text>

            {!isOnline ? (
              <Card style={{ padding: 20 }}>
                <Text style={{ textAlign: "center", color: "#777", marginBottom: 10 }}>
                  You're currently offline. Turn on availability to start receiving walk requests.
                </Text>
                <Button mode="contained" onPress={() => handleToggleOnline(true)}>
                  Go Online
                </Button>
              </Card>
            ) : (
              pendingRequests.map((req) => (
                <Card key={req.id} style={{ marginBottom: 12, padding: 16 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
                    <Avatar.Text size={48} label={req.wanderer.split(" ").map((n) => n[0]).join("")} />
                    <View style={{ marginLeft: 10, flex: 1 }}>
                      <Text style={{ fontWeight: "600" }}>{req.wanderer}</Text>
                      <Text style={{ color: "#888", fontSize: 12 }}>
                        ⭐ {req.rating} · {req.duration}
                      </Text>
                      <Text style={{ color: "#888", fontSize: 12 }}>
                        {req.location} · {req.distance}
                      </Text>
                    </View>
                    <Text style={{ fontWeight: "bold", color: theme.colors.primary }}>{req.earnings}</Text>
                  </View>
                  <View style={{ flexDirection: "row", gap: 10 }}>
                    <Button
                      mode="contained"
                      onPress={() => handleAcceptRequest(req.id)}
                      style={{ flex: 1 }}
                    >
                      Accept
                    </Button>
                    <Button mode="outlined" style={{ flex: 1 }}>
                      Decline
                    </Button>
                  </View>
                </Card>
              ))
            )}
          </View>
        )}

        {activeTab === "history" && (
          <View>
            <Text style={{ fontWeight: "700", fontSize: 18, marginBottom: 10 }}>
              Walk History
            </Text>
            {completedWalks.map((walk) => (
              <Card key={walk.id} style={{ marginBottom: 10, padding: 16 }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Avatar.Text size={40} label={walk.wanderer.split(" ").map((n) => n[0]).join("")} />
                  <View style={{ marginLeft: 10 }}>
                    <Text style={{ fontWeight: "600" }}>{walk.wanderer}</Text>
                    <Text style={{ color: "#888", fontSize: 12 }}>{walk.date}</Text>
                  </View>
                  <View style={{ marginLeft: "auto", alignItems: "flex-end" }}>
                    <Text style={{ fontWeight: "bold", color: theme.colors.primary }}>
                      {walk.earnings}
                    </Text>
                    <Text style={{ color: "#888", fontSize: 12 }}>⭐ {walk.rating}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        {activeTab === "profile" && (
          <View>
            <Text style={{ fontWeight: "700", fontSize: 18, marginBottom: 10 }}>Profile</Text>
            <Card style={{ padding: 20, alignItems: "center" }}>
              <Avatar.Text size={80} label={userName[0]} />
              <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 10 }}>{userName}</Text>
              <Text style={{ color: "#888", marginBottom: 20 }}>Verified Walker</Text>
              <Button mode="outlined" icon="account" style={{ width: "100%", marginBottom: 8 }}>
                Edit Profile
              </Button>
              <Button mode="outlined" icon="cog" style={{ width: "100%", marginBottom: 8 }}>
                Preferences
              </Button>
              <Button mode="outlined" icon="cash" style={{ width: "100%", marginBottom: 8 }}>
                Earnings & Payouts
              </Button>
              <Button
                mode="outlined"
                textColor="red"
                icon="logout"
                onPress={() => navigation.navigate("Login" as never)}
                style={{ width: "100%", marginTop: 8 }}
              >
                Logout
              </Button>
            </Card>
          </View>
        )}
      </ScrollView>

      {/* Bottom Tabs */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          borderTopWidth: 1,
          borderColor: "#ddd",
          paddingVertical: 8,
          backgroundColor: theme.colors.surface,
          position: "absolute",
          bottom: 0,
          width: "100%",
        }}
      >
        <Button
          icon="map-marker"
          onPress={() => setActiveTab("requests")}
          textColor={activeTab === "requests" ? theme.colors.primary : "#888"}
        >
          Requests
        </Button>
        <Button
          icon="history"
          onPress={() => setActiveTab("history")}
          textColor={activeTab === "history" ? theme.colors.primary : "#888"}
        >
          History
        </Button>
        <Button
          icon="account"
          onPress={() => setActiveTab("profile")}
          textColor={activeTab === "profile" ? theme.colors.primary : "#888"}
        >
          Profile
        </Button>
      </View>

      <Toast />
    </View>
  );
}
