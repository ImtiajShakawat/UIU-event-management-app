import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";

export default function Notifications({ user, setScreen }) {

  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ================= FETCH NOTIFICATIONS =================
  const fetchNotifications = async () => {
    try {
      console.log("USER:", user);
      console.log("USER ID:", user?.id);

      if (!user?.id) {
        setMessage("User ID not found");
        return;
      }

      setMessage("Loading notifications...");

      const response = await fetch(
        `http://127.0.0.1:3000/api/notifications/${user.id}`
      );

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        setMessage("Server did not return JSON");
        return;
      }

      const data = await response.json();

      if (response.ok) {
        setNotifications(data);
        setMessage("");
      } else {
        setMessage("Failed to load notifications");
      }

      setLoading(false);

    } catch (error) {
      console.log("ERROR:", error);
      setMessage("Server error");
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // ================= FORMAT DATE =================
  const formatDate = (dateString) => {
    if (!dateString) return "No date";

    const date = new Date(dateString);

    if (isNaN(date.getTime())) return "Invalid Date";

    return date.toLocaleString("en-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

   return (
    <View style={styles.container}>

      {/* HEADER */}
      <Text style={styles.title}>🔔 Notifications</Text>

      {/* BACK BUTTON */}
      <TouchableOpacity onPress={() => setScreen("dashboard")}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      {/* LOADING */}
      {loading && (
        <Text style={styles.message}>Loading notifications...</Text>
      )}

      {/* EMPTY STATE */}
      {!loading && notifications.length === 0 && (
        <Text style={styles.empty}>
          No notifications yet
        </Text>
      )}

      {/* NOTIFICATIONS LIST */}
      <ScrollView>
        {notifications.map((item) => (
          <View key={item.id} style={styles.card}>

            <Text style={styles.text}>
              {item.message}
            </Text>

            <Text style={styles.time}>
              {formatDate(item.created_at)}
            </Text>

          </View>
        ))}
      </ScrollView>

    </View>
  );
}

      
/* ================= STYLES ================= */
const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  back: {
    color: "#FF7A00",
    marginBottom: 10,
    fontWeight: "bold",
  },

  message: {
    marginBottom: 10,
    color: "gray",
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  text: {
    fontSize: 14,
    marginBottom: 5,
  },

  time: {
    fontSize: 12,
    color: "gray",
  },
});
