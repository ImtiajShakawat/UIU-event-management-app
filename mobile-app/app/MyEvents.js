import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function MyEvents({ user, setScreen }) {
  const [events, setEvents] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [message, setMessage] = useState("");

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleString("en-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const fetchMyEvents = async () => {
    try {
      setMessage("Loading your events...");

      const response = await fetch(
        `http://127.0.0.1:3000/api/my-events/${user.id}`
      );

      const data = await response.json();

      if (response.ok) {
        setEvents(data);
        setMessage("");
      } else {
        setMessage("Failed to load events");
      }
    } catch (error) {
      console.log(error);
      setMessage("Server error");
    }
  };

  useEffect(() => {
    fetchMyEvents();
  }, []);

  // ================= REMOVE EVENT =================
  const removeMyEvent = async (eventId) => {
    try {
      const response = await fetch(
       `http://127.0.0.1:3000/api/my-events/${user?.id}/${eventId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        // remove from UI instantly
        setMyEvents((prev) =>
          prev.filter((event) => event.id !== eventId)
        );
      } else {
        setMessage(data.error || "Failed to remove event");
      }

    } catch (error) {
      console.log(error);
      setMessage("Server error");
    }
  };


  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => setScreen("dashboard")}
      >
        <Text style={styles.backBtnText}>
          ← Back to Dashboard
        </Text>
      </TouchableOpacity>

      <Text style={styles.title}>🎯 My Events</Text>

      {message ? (
        <Text style={styles.message}>{message}</Text>
      ) : null}

      <ScrollView>
        {events.length === 0 ? (
          <Text style={styles.empty}>
            No joined events found
          </Text>
        ) : (
          events.map((event, index) => (
            <View
              key={event.id}

            >
              <Text style={styles.eventTitle}>
                {event.title}
              </Text>

              <Text style={styles.eventText}>
                📍 {event.location}
              </Text>

              <Text style={styles.eventText}>
                📅 {formatDate(event.event_date)}
              </Text>

              <Text style={styles.eventText}>
                🏷 {event.category}
              </Text>
                 {/* ================= REMOVE BUTTON ================= */}
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => removeMyEvent(event.id)}
              >
                <Text style={{ color: "#fff" }}>
                  Remove Event
                </Text>
              </TouchableOpacity>

            </View>
          ))
        )}

      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
  },

  backBtn: {
    backgroundColor: "#FF7A00",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },

  backBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  message: {
    marginBottom: 10,
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: "#FF7A00",
  },

  eventTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF7A00",
    marginBottom: 5,
  },

  eventText: {
    fontSize: 14,
    marginBottom: 4,
  },

  removeBtn: {
    backgroundColor: "red",
    padding: 8,
    marginTop: 10,
    borderRadius: 6,
    alignItems: "center",
  },
});
