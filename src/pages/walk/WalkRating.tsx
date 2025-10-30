import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Button } from "@/components/ui/button"; // must be RN-compatible
import { Card } from "@/components/ui/card";     // RN version
import { useToast } from "@/hooks/use-toast";
import { Star, ThumbsUp, Heart, Shield, MessageCircle } from "lucide-react-native";

const WalkRating = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { toast } = useToast();
  const { walkId } = route.params || {};

  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");

  const walker = { name: "Sarah Johnson" };

  const quickTags = [
    { icon: ThumbsUp, label: "Great Company", value: "great_company" },
    { icon: Shield, label: "Felt Safe", value: "felt_safe" },
    { icon: MessageCircle, label: "Good Conversation", value: "good_conversation" },
    { icon: Heart, label: "Kind & Caring", value: "kind_caring" },
  ];

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a star rating before submitting.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Thank You!",
      description: "Your feedback helps us improve the community.",
    });

    setTimeout(() => {
      // navigate based on userRole
      const userRole = "wanderer"; // replace with your state logic
      navigation.navigate(userRole === "wanderer" ? "WandererDashboard" : "WalkerDashboard");
    }, 1500);
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 20 }}>
      <Card>
        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>How was your walk?</Text>
          <Text style={{ color: "#666" }}>Rate your experience with {walker.name}</Text>
        </View>

        {/* Star Rating */}
        <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: 20 }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity key={star} onPress={() => setRating(star)}>
              <Star
                size={32}
                color={star <= rating ? "#facc15" : "#ccc"}
                fill={star <= rating ? "#facc15" : "none"}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Tags */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ marginBottom: 8, color: "#666" }}>Quick Feedback (Optional)</Text>
          {quickTags.map((tag) => (
            <TouchableOpacity
              key={tag.value}
              onPress={() => handleTagToggle(tag.value)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: selectedTags.includes(tag.value) ? "#14b8a6" : "#ccc",
                borderRadius: 10,
                padding: 10,
                marginVertical: 4,
              }}
            >
              <tag.icon size={16} color="#333" />
              <Text style={{ marginLeft: 8 }}>{tag.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Feedback */}
        <TextInput
          placeholder="Share more details..."
          value={feedback}
          onChangeText={setFeedback}
          multiline
          numberOfLines={4}
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 10,
            padding: 10,
            marginBottom: 20,
          }}
        />

        <Button onPress={handleSubmit}>Submit Rating</Button>
        <Button variant="ghost" style={{ marginTop: 10 }} onPress={() => navigation.goBack()}>
          Skip for Now
        </Button>
      </Card>
    </ScrollView>
  );
};

export default WalkRating;
