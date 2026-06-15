import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

export default function GuestRegister({ eventId, setScreen }) {
 
  
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [institution, setInstitution] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");

  const registerGuest = async () => {

   console.log("REGISTER BUTTON CLICKED");
  console.log({
    fullName,
    email,
    phone,
    dob,
    nationalId,
    institution,
    emergencyName,
    emergencyPhone,
  });

    try {


      if (
        
        !fullName ||
        !email ||
        !phone ||
        !dob ||
        !nationalId ||
        !emergencyName ||
        !emergencyPhone
      ) {
        Alert.alert("Error", "Please fill all required fields");
        return;
      }

      const res = await fetch(
        "http://127.0.0.1:3000/api/guest-register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
      
            full_name: fullName,
            email,
            phone,
            date_of_birth: dob.split(" ")[0],
            national_id: nationalId,
            institution,
            emergency_contact_name: emergencyName,
            emergency_contact_phone: emergencyPhone,
          }),
        }
      );

      let data;

      try{
data = await res.json();
    } catch (e) {
      console.log("NOT JSON RESPONSE ❌");

      const text = await res.text();
      console.log("FULL RESPONSE:", text);

      return;
    }


      if (!res.ok) {
          Alert.alert("Error", data.error || "Registration failed");
          return;
      }

        Alert.alert("Success", "Registered successfully 🎉");

        console.log("USER CREATED: ", data);

        setScreen("dashboard");
    

      } catch (error) {
        console.log(error);
        Alert.alert("Error", "Server error");
      }
    };
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Guest Registration</Text>

      <TextInput
        placeholder="Full Name *"
        style={styles.input}
        value={fullName}
        onChangeText={setFullName}
      />

      <TextInput
        placeholder="Email *"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Phone *"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="Date of Birth (YYYY-MM-DD) *"
        style={styles.input}
        value={dob}
        onChangeText={setDob}
      />

      <TextInput
        placeholder="National ID / Passport *"
        style={styles.input}
        value={nationalId}
        onChangeText={setNationalId}
      />

      <TextInput
        placeholder="Institution / Company"
        style={styles.input}
        value={institution}
        onChangeText={setInstitution}
      />

      <TextInput
        placeholder="Emergency Contact Name *"
        style={styles.input}
        value={emergencyName}
        onChangeText={setEmergencyName}
      />

      <TextInput
        placeholder="Emergency Contact Phone *"
        style={styles.input}
        value={emergencyPhone}
        onChangeText={setEmergencyPhone}
      />

      <TouchableOpacity style={styles.button} onPress={registerGuest}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

    </ScrollView>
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
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  button: {
    backgroundColor: "#FF7A00",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
