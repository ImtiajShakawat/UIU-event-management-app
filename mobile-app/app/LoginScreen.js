import React, { useState, useRef, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated, Easing} from "react-native";

export default function LoginScreen({ setScreen, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  /* ================= UIU LOGO ANIMATION ================= */
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1.15,
            duration: 900,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 900,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 0.7,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  /* ================= INPUT BORDER ANIMATION ================= */
  const borderAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    /* LOGO PULSE */
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.15,
          duration: 900,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 900,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    ).start();

    /* BORDER COLOR LOOP */
    Animated.loop(
      Animated.timing(borderAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: false, // required for color animation
      })
    ).start();
  }, []);

  /* BORDER COLOR INTERPOLATION */
  const borderColor = borderAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["#1E3A8A", "#FF7A00", "#10B981"],
  });


  const handleLogin = async () => {
    // ❌ Validation
    if (!email || !password) {
      setMessage("⚠ Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      // ❌ Backend error handling
      if (!response.ok) {
        setMessage(data.error || "Login failed");
        return;
      }

      // ✅ Save user safely
      if (setUser && typeof setUser === "function") {
        setUser(data.user);
      }

      setMessage("✅ Login successful");

      // 🚀 ROLE BASED NAVIGATION
      const role = data?.user?.role;

      if (role === "admin") {
        setScreen("admin");
      } else {
        setScreen("dashboard");
      }

    } catch (error) {
      console.log("Login Error:", error);
      setMessage("❌ Server not reachable (CORS / backend issue)");
    }
  };

  return (
    <View style={styles.container}>
        {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <Animated.View
          style={[
            styles.logoBox,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
    <Text style={styles.logoText}>UIU</Text>
  </Animated.View>

  <Text style={styles.universityName}>
    United International University
  </Text>

  <Text style={styles.subtitle}>
    Student Login Portal
  </Text>
</View>

<Text style={styles.title}>Welcome Back</Text>

        {/* ================= CARD ================= */}
      <View style={styles.card}>

        {message !== "" && (
          <Text style={styles.message}>{message}</Text>
        )}

        {/* EMAIL INPUT */}
        <Animated.View style={[styles.inputBox, { borderColor }]}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
          />
        </Animated.View>

        {/* PASSWORD INPUT */}
        <Animated.View style={[styles.inputBox, { borderColor }]}>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
        </Animated.View>


      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Go to Register */}
      <TouchableOpacity onPress={() => setScreen("register")}>
        <Text style={styles.link}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
    </View>
  );
}


 const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#F4F6F9",
  },

  header: {
    alignItems: "center",
    marginBottom: 25,
  },

  logoBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#ee7b0f",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  logoText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  universityName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E3A8A",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#1E3A8A",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },

  inputBox: {
    borderWidth: 2,
    borderRadius: 10,
    marginBottom: 12,
    paddingHorizontal: 5,
  },

  input: {
    padding: 12,
    fontSize: 15,
  },

  button: {
    backgroundColor: "#1E3A8A",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  message: {
    textAlign: "center",
    marginBottom: 10,
    color: "red",
    fontWeight: "600",
  },

  link: {
    marginTop: 15,
    textAlign: "center",
    color: "#1E3A8A",
    fontWeight: "bold",
  },
});