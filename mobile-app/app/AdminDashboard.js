import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
  Modal,
} from "react-native";

export default function AdminDashboard({ user, setScreen }) {

  const [events, setEvents] = useState([]);

  const [message, setMessage] = useState("");

  // FORM STATE
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [category, setCategory] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [image, setImage] = useState(null);
  const [speaker, setSpeaker] = useState("");
  const [capacity, setCapacity] = useState("");
  const [duration, setDuration] = useState("");
  const [eligibility, setEligibility] = useState("");
  const [rewards, setRewards] = useState("");
  const [fee, setFee] = useState("");

  // ================= DATE FIX =================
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

  const formatForDB = (date) => {
    return date.replace("T", " ").slice(0, 19);
  };

  // ================= FETCH EVENTS =================
  const fetchEvents = async () => {
    try {
      const res = await fetch("http://127.0.0.1:3000/api/events");
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

   // ================= PICK IMAGE =================
  const pickImage = async  () => { 
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };


  /* ================= UPLOAD IMAGE TO BACKEND ================= */
  const uploadImage = async (image) => {
    const uri = image.uri;

  // 👇 ONLY FOR WEB (IMPORTANT FIX)
  const response = await fetch(uri);
  const blob = await response.blob();

  const formData = new FormData();

  formData.append("file", blob, "photo.jpg");
  formData.append("upload_preset", "event_upload");
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dwrlhz7iy/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
console.log("FULL RESPONSE:", data);


  if (!res.ok) {
    throw new Error("Upload failed");
  }

  return data.secure_url;
};

  // ================= CREATE EVENT =================
  const createEvent = async () => {
  if (!title || !description || !location || !eventDate || !category || !speaker || !capacity  || !duration || !eligibility || !rewards || !fee) {
    Alert.alert("Error", "Please fill all fields");
    return;
  }

    // 1️⃣ Upload image to Cloudinary FIRST
    try  {
      let imageUrl = "";

    if (image) {
      imageUrl = await uploadImage(image);
    }
      
    
    const payload = {
      title,
      description,
      location,
      event_date: formatForDB(eventDate),
      category,
      created_by: user?.id,
      image_url: imageUrl, // ✅ FIXED
      speaker,
      capacity,
      duration,
      eligibility,
      rewards,
      fee,
    };
    
    

    const res = await fetch("http://127.0.0.1:3000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (res.ok) {
      Alert.alert("Success", data.message);
      setShowModal(false);
      fetchEvents();

      setTitle("");
      setDescription("");
      setLocation("");
      setEventDate("");
      setCategory("");
      setImage(null);
      setSpeaker("");
      setCapacity("");
      setDuration("");
      setEligibility("");
      setRewards("");
      setFee("");
      setShowForm(false);

      fetchEvents();
    } else {
      Alert.alert("Error", data.error);
    }

  } catch (err) {
    console.log(err);
  }
};
  
 // ================= DELETE EVENT (FIXED) =================
  const deleteEvent = async (id) => {
    try {
      const res = await fetch(
        `http://127.0.0.1:3000/api/events/${id}`,

        { method: "DELETE" }
      );

      const data = await res.json();

      if (res.ok) {
        Alert.alert("Success", data.message);
        fetchEvents();
      } else {
        Alert.alert("Error", data.error);
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Server error");
    }
  };


  // ================= EDIT =================
  const startEdit = (event) => {
    setEditingId(event.id);
    setTitle(event.title);
    setDescription(event.description);
    setLocation(event.location);
    setEventDate(event.event_date);
    setCategory(event.category);
    setImage(event.image_url ? { uri: event.image_url } : null);
    setSpeaker(event.speaker || "");
    setCapacity(event.capacity || "");
    setDuration(event.duration || "");
    setEligibility(event.eligibility || "");
    setRewards(event.rewards || "");
    setFee(event.fee || "");
    setShowForm(true);
  };

  // ================= UPDATE =================
  const updateEvent = async () => {
    try {
      setMessage("🔄 Updating event...");

         let imageUrl = image?.uri || "";

if (image && image.uri && !image.uri.startsWith("http") ){
        imageUrl = await uploadImage(image);
      }

      const res = await fetch(
        `http://127.0.0.1:3000/api/events/${editingId}`,

        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            location,
            event_date: eventDate,
            category,
            image_url: imageUrl,
            speaker,
            capacity,
            duration,
            eligibility,
            rewards,
            fee,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        Alert.alert("Success", data.message);

        setEditingId(null);
        setTitle("");
        setDescription("");
        setLocation("");
        setEventDate("");
        setCategory("");
        setShowForm(false);
        setImage(null);
        setSpeaker("");
        setCapacity("");
        setDuration("");
        setEligibility("");
        setRewards("");
        setFee("");

        fetchEvents();
      } else {
        Alert.alert("Error", data.error);
      }

    } catch (err) {
      console.log(err);
    }
  };

 return (
  <View style={styles.container}>

    {/* ================= HEADER ================= */}
    <View style={styles.header}>
      <Text style={styles.title}>🛠️ Admin Dashboard</Text>
      <Text style={styles.subtitle}>Manage UIU Events </Text>
    </View>

    <ScrollView>

      {/* ================= STATS ================= */}
      <View style={styles.statsCard}>
        <Text style={styles.statsText}>
          Total Events: {events.length}
        </Text>
      </View>

      {/* ================= ACTION BUTTON ================= */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setShowForm(!showForm);
          setEditingId(null); // reset edit mode
        }}
      >
        <Text style={styles.buttonText}>
          {showForm ? "Close Form" : "+ Create New Event"}
        </Text>
      </TouchableOpacity>

      {/* ================= FORM SECTION ================= */}
      {showForm && (
        <View style={styles.formCard}>

          <Text style={styles.sectionTitle}>
            {editingId ? "✏️ Edit Event" : "➕ Create Event"}
          </Text>

          <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
          <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={styles.input} />
          <TextInput placeholder="Location" value={location} onChangeText={setLocation} style={styles.input} />
          <TextInput placeholder="Date (YYYY-MM-DDTHH:MM)" value={eventDate} onChangeText={setEventDate} style={styles.input} />

          <TextInput placeholder="Speaker" value={speaker} onChangeText={setSpeaker} style={styles.input} />
          <TextInput placeholder="Capacity" value={capacity} onChangeText={setCapacity} style={styles.input} />
          <TextInput placeholder="Duration" value={duration} onChangeText={setDuration} style={styles.input} />
          <TextInput placeholder="Eligibility" value={eligibility} onChangeText={setEligibility} style={styles.input} />
          <TextInput placeholder="Rewards" value={rewards} onChangeText={setRewards} style={styles.input} />
          <TextInput placeholder="Fee" value={fee} onChangeText={setFee} style={styles.input} />

          {/* CATEGORY */}
          <Text style={{ fontWeight: "bold", marginVertical: 10 }}>
            Select Category
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {[
              "Robotics",
              "Career & Professional Development",
              "Tech Hacking & Innovation",
              "Academics & Research",
              "Sports & Athletics",
              "Cultural & Extracurricular",
            ].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setCategory(item)}
                style={{
                  backgroundColor: category === item ? "#FF7A00" : "#eee",
                  padding: 8,
                  margin: 4,
                  borderRadius: 20,
                }}
              >
                <Text style={{ color: category === item ? "#fff" : "#000" }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* IMAGE */}
          <TouchableOpacity onPress={pickImage} style={styles.button}>
            <Text style={styles.buttonText}>
              {image ? "Change Image" : "Pick Image"}
            </Text>
          </TouchableOpacity>

          {image && (
            <Image
              source={{ uri: image.uri }}
              style={{
                width: "100%",
                height: 180,
                borderRadius: 10,
                marginTop: 10,
              }}
            />
          )}

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#007bff" }]}
            onPress={editingId ? updateEvent : createEvent}
          >
            <Text style={styles.buttonText}>
              {editingId ? "Update Event" : "Create Event"}
            </Text>
          </TouchableOpacity>

        </View>
      )}

      {/* ================= EVENT LIST ================= */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>📅 All Events</Text>
      </View>

      {events.map((event) => (
        <View key={event.id} style={styles.card}>

          <Text style={styles.eventTitle}>{event.title}</Text>

          <Text>📍 {event.location}</Text>
          <Text>📅 {formatDate(event.event_date)}</Text>
          <Text style={styles.category}>{event.category}</Text>

          <Text>🎤 Speaker: {event.speaker || "N/A"}</Text>
          <Text>👥 Capacity: {event.capacity || "N/A"}</Text>
          <Text>⏳ Duration: {event.duration || "N/A"}</Text>
          <Text>🎯 Eligibility: {event.eligibility || "All Students"}</Text>
          <Text>🏆 Rewards: {event.rewards || "None"}</Text>
          <Text>
            💰 Fee: {event.fee == 0 ? "Free" : `${event.fee} BDT`}
          </Text>

          <Text style={{ marginTop: 5 }}>
            📝 {event.description || "No description available"}
          </Text>

          {event.image_url && (
            <Image
              source={{ uri: event.image_url }}
              style={{ width: "100%", height: 400, borderRadius: 12, marginTop: 10, }}
              resizeMode="contain"
            />
          )}

          {/* ACTIONS */}
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => startEdit(event)}
            >
              <Text style={styles.btnText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteEvent(event.id)}
            >
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>

        </View>
      ))}

      {/* ================= LOGOUT ================= */}
      <TouchableOpacity
        style={styles.logout}
        onPress={() => setScreen("login")}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Logout
        </Text>
      </TouchableOpacity>

    </ScrollView>
  </View>
);
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({

  /* ================= MAIN CONTAINER ================= */
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
    padding: 15,
  },

  /* ================= HEADER ================= */
  header: {
    backgroundColor: "#FF7A00",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },

  subtitle: {
    color: "#fff",
    textAlign: "center",
    marginTop: 5,
    opacity: 0.9,
  },

  /* ================= STATS CARD ================= */
  statsCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  statsText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF7A00",
    textAlign: "center",
  },

  /* ================= FORM CARD ================= */
  formCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
    marginBottom: 15,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },

  /* ================= INPUT ================= */
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#fafafa",
  },

  /* focus feel (optional UX upgrade) */
  inputFocus: {
    borderColor: "#FF7A00",
  },

  /* ================= BUTTON ================= */
  button: {
    backgroundColor: "#FF7A00",
    padding: 14,
    borderRadius: 10,
    marginVertical: 8,

    shadowColor: "#FF7A00",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 2,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  /* ================= EVENT CARD ================= */
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,

    borderLeftWidth: 5,
    borderLeftColor: "#FF7A00",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  eventTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },

  category: {
    color: "#FF7A00",
    fontWeight: "bold",
    marginTop: 5,
  },

  /* ================= ROW BUTTONS ================= */
  row: {
    flexDirection: "row",
    marginTop: 10,
  },

  editBtn: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
    flex: 1,
  },

  deleteBtn: {
    backgroundColor: "#ff3b30",
    padding: 10,
    borderRadius: 8,
    flex: 1,
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  /* ================= LOGOUT ================= */
  logout: {
    backgroundColor: "#ff3b30",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

});
