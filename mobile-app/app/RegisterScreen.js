import React, { useState, useEffect, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Animated, Easing } from "react-native";

export default function RegisterScreen({ setScreen, setUser }) {
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const borderAnim = useRef(new Animated.Value(0)).current;


  // 🎬 Animation value
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // 🔁 Pulse animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  

   useEffect(() => {
    Animated.loop(
      Animated.timing(borderAnim, {
        toValue: 1,
        duration: 2500,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
  }, []);

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["#1E3A8A", "#00AEEF", "#1E3A8A"],
  });


  const handleRegister = async () => {
    // ❌ Empty check
    if (!fullName || !studentId || !department || !email || !password) {
      setMessage("⚠ Please fill all fields");
      return;
    }

    // ❌ Student ID validation (9–11 digits)
    if (!/^\d{9,11}$/.test(studentId)) {
      setMessage("⚠ Student ID must be 9 to 11 digits");
      return;
    }

    // ❌ Department email validation
    let domain = "";

    if (department.toLowerCase() === "cse") domain = "@bscse.uiu.ac.bd";
    else if (department.toLowerCase() === "eee") domain = "@eee.uiu.ac.bd";
    else if (department.toLowerCase() === "bba") domain = "@bba.uiu.ac.bd";
    else {
      setMessage("⚠ Invalid department");
      return;
    }

    if (!email.endsWith(domain)) {
      setMessage(`⚠ Use ${domain} email`);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          student_id: studentId,
          department,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registered successfully");

        // auto login
        setUser({
          full_name: fullName,
          student_id: studentId,
          department,
          email,
        });

        setScreen("dashboard");
      } else {
        setMessage(data.error || "Registration failed");
      }
    } catch (err) {
      console.log(err);
      setMessage("❌ Server error");
    }
  };

  return (
  <ScrollView contentContainerStyle={styles.container}>

    {/* ================= HEADER ================= */}
    <View style={styles.header}>
      
      <Animated.View
          style={[
            styles.logoBox,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
        <Text style={styles.logoText}>UIU</Text>
      </Animated.View>

      <Text style={styles.title}>United International University</Text>
      <Text style={styles.subtitle}>Student Registration Portal</Text>

    </View>

    {/* ================= MESSAGE ================= */}
    {message !== "" && <Text style={styles.message}>{message}</Text>}

    {/* ================= FORM CARD ================= */}
    
     {/* FULL NAME */}
      <Animated.View style={[styles.inputWrapper, { borderColor }]}>
        <TextInput
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
        />
      </Animated.View>

      {/* STUDENT ID */}
      <Animated.View style={[styles.inputWrapper, { borderColor }]}>
        <TextInput
          placeholder="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          keyboardType="numeric"
          style={styles.input}
        />
      </Animated.View>

      {/* DEPARTMENT */}
      <Animated.View style={[styles.inputWrapper, { borderColor }]}>
        <TextInput
          placeholder="Department (cse/eee/bba)"
          value={department}
          onChangeText={setDepartment}
          style={styles.input}
        />
      </Animated.View>

      {/* EMAIL */}
      <Animated.View style={[styles.inputWrapper, { borderColor }]}>
        <TextInput
          placeholder="UIU Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
      </Animated.View>

      {/* PASSWORD */}
      <Animated.View style={[styles.inputWrapper, { borderColor }]}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
      </Animated.View>

          {/* REGISTER BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      {/* LOGIN LINK */}
      <TouchableOpacity onPress={() => setScreen("login")}>
        <Text style={styles.link}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>

      {/* GUEST REGISTRATION */}
      <TouchableOpacity onPress={() => setScreen("guestRegister")}>
        <Text style={styles.guestText}>
          Register as Guest (Outside UIU)
        </Text>
      </TouchableOpacity>

    

  </ScrollView>
);
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F4F6F9",
    padding: 20,
    justifyContent: "center",
  },

  header: {
    alignItems: "center",
    marginBottom: 25,
  },

  logoBox: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: "#eb9526",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },

  logoText: {
    color: "#ece8e2",
    fontSize: 28,
    fontWeight: "bold",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#1E3A8A",
  },

  message: {
    textAlign: "center",
    marginBottom: 10,
    color: "red",
  },

  /* INPUT WRAPPER (ANIMATED BORDER) */
  inputWrapper: {
    borderWidth: 2,
    borderRadius: 10,
    marginBottom: 12,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },

  input: {
    padding: 12,
    fontSize: 14,
  },

  button: {
    backgroundColor: "#1E3A8A",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  loginText: {
    marginTop: 12,
    textAlign: "center",
    color: "#2563EB",
    fontWeight: "600",
  },

  guestText: {
    marginTop: 10,
    textAlign: "center",
    color: "#0EA5E9",
    fontWeight: "bold",
  },

  link: {
    marginTop: 15,
    textAlign: "center",
    color: "#2563EB",
    fontWeight: "600",
  },
});
