import React, {useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";

export default function Dashboard({ user, setScreen }) {

  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // ================= FORMAT DATE =================
  const formatDate = (dateString) => {
    if (!dateString) return "No date available";

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      return "Invalid Date";
    }

    return date.toLocaleString("en-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ================= FETCH EVENTS =================
  const fetchEvents = async () => {
    try {
      setMessage("Loading events...");

      const response = await fetch(
        "http://127.0.0.1:3000/api/events"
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

 
  // ================= JOIN EVENT =================
  
const joinEvent = async (eventId) => {
  try {
    const response = await fetch(
      "http://127.0.0.1:3000/api/register-event",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user?.id,
          event_id: eventId,
        }),
      }
    );
        
    const data = await response.json();
    // ✅ HANDLE ALREADY JOINED (NO ERROR FEELING)
    if (response.status === 409) {
      setMessage("⚠ You already joined this event");

      // optional clean log
      console.log("Duplicate join blocked (409)");
      return;
    }

    ;

    if (response.ok) {
      setMessage("✅ Joined successfully");

      // 🔥 instantly update UI
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === eventId ? { ...ev, joined: true } : ev
        )
      );
    } else {
      setMessage(data.error || "Something went wrong");
    }

  } catch (error) {
    console.log(error);
    setMessage("Server error");
  }
};

  // ================= DELETE MY EVENT (ADDED ONLY FUNCTION) =================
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
        setMessage("✅ Event removed successfully");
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

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>🎓 UIU Student Dashboard</Text>
        <Text style={styles.subtitle}>
          Welcome, {user?.full_name || "Student"}
        </Text>
      </View>

      <ScrollView>

        {/* PROFILE */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👤 Profile Info</Text>

          <Text>Name: {user?.full_name || "N/A"}</Text>
          <Text>ID: {user?.student_id || "N/A"}</Text>
          <Text>Dept: {user?.department || "N/A"}</Text>
          <Text>Email: {user?.email || "N/A"}</Text>
        </View>

        {/* EVENTS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📅 Events</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={fetchEvents}
          >
            <Text style={styles.buttonText}>Load Events</Text>
          </TouchableOpacity>

          {message ? (
            <Text style={{ marginTop: 10 }}>{message}</Text>
          ) : null}

          {/* CATEGORY FILTER */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              "All",
              "Robotics",
              "Career & Professional Development",
              "Tech Hacking & Innovation",
              "Academics & Research",
              "Sports & Athletics",
              "Cultural & Extracurricular",
            ].map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={{
                  backgroundColor:
                    selectedCategory === cat ? "#FF7A00" : "#eee",
                  padding: 8,
                  borderRadius: 20,
                  marginRight: 8,
                }}
              >
                <Text style={{ color: selectedCategory === cat ? "#fff" : "#000" }}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* EVENTS LIST */}
          {events
            .filter((event) =>
              selectedCategory === "All"
                ? true
                : event.category === selectedCategory
            )
             .map((event) => (
              <View key={event.id} style={{ marginTop: 15 }}>
                
                {/* EVENT IMAGE */}
                {event.image_url ? (
                  <Image
                    source={{ uri: event.image_url }}
                    style={{
                      width: "100%",
                      height: 180,
                      borderRadius: 10,
                      marginBottom: 10,
                    }}
                    resizeMode="cover"
                  />
                ) : null}

                <Text style={styles.eventTitle}>
                  {event.title}
                </Text>

                <Text>📍 {event.location}</Text>

                <Text>📅 {formatDate(event.event_date)}</Text>

                <Text>🏷️ {event.category}</Text>

                <Text>🎤 Speaker: {event.speaker || "N/A"}</Text>

<Text>👥 Capacity: {event.capacity || "N/A"}</Text>

<Text>⏳ Duration: {event.duration || "N/A"}</Text>

<Text>🎯 Eligibility: {event.eligibility || "All UIU Students"}</Text>

<Text>🏆 Rewards: {event.rewards || "None"}</Text>

<Text>
  💰 Fee: {event.fee == 0 ? "Free" : `${event.fee} BDT`}
</Text>

<Text style={{ marginTop: 5 }}>
  📝 {event.description || "No description available"}
</Text>

                {!event.joined ? (
  <TouchableOpacity
    style={styles.joinBtn}
    onPress={() => joinEvent(event.id)}
  >
    <Text style={{ color: "#fff" }}>Join Event</Text>
  </TouchableOpacity>
) : (
  <Text style={{ color: "green", marginTop: 10 }}>
    ✔ Already Joined
  </Text>
       
       
)}
        </View>
  ))}

    </View>
                                          
        {/* QUICK ACTIONS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>⚡ Quick Actions</Text>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => setScreen("myEvents")}
          >
            <Text>My Events</Text>
          </TouchableOpacity>
        
        <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => setScreen("notifications")}
          >
            <Text>🔔 Notifications</Text>
          </TouchableOpacity>
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          style={styles.logout}
          onPress={() => setScreen("login")}
        >
          <Text style={{ color: "#fff" }}>Logout</Text>
        </TouchableOpacity>

      

      </ScrollView>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
  },

  header: {
    backgroundColor: "#FF7A00",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },

  subtitle: {
    color: "#fff",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#FF7A00",
    padding: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  eventTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF7A00",
  },

  joinBtn: {
    backgroundColor: "green",
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  actionBtn: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },

  logout: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
});
