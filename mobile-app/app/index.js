import React, { useState } from "react";
import { View, Text } from "react-native";

import RegisterScreen from "./RegisterScreen";
import LoginScreen from "./LoginScreen";
import Dashboard from "./Dashboard";
import AdminDashboard from "./AdminDashboard";
import MyEvents from "./MyEvents"; // ✅ ADDED THIS
import Notifications from "./Notifications";
import GuestRegister from "./GuestRegister";

export default function Index() {
  const [screen, setScreen] = useState("register");
  const [user, setUser] = useState(null);
  const [selectedEventId, setSelectedEventId] = useState(null);

  // 🟢 REGISTER SCREEN
  if (screen === "register") {
    return (
      <RegisterScreen
        setScreen={setScreen}
        setUser={setUser}
      />
    );
  }

  // 🟡 LOGIN SCREEN
  if (screen === "login") {
    return (
      <LoginScreen
        setScreen={setScreen}
        setUser={setUser}
      />
    );
  }

  // 🔵 DASHBOARD
  if (screen === "dashboard") {
    return (
      <Dashboard
        user={user || { full_name: "Student" }}
        setScreen={setScreen}
      />
    );
  }

  // 🟣 MY EVENTS (✅ FIX ADDED)
  if (screen === "myEvents") {
    return (
      <MyEvents
        user={user}
        setScreen={setScreen}
      />
    );
  }

  if (screen === "notifications") {
  return (
    <Notifications
      user={user}
      setScreen={setScreen}
    />
  );
}

  // 🔴 ADMIN DASHBOARD
  if (screen === "admin") {
    return (
      <AdminDashboard
        setScreen={setScreen}
      />
    );
  }

if (screen === "guestRegister") {
    return (
      <GuestRegister
        setScreen={setScreen}
        setUser={setUser}
        evenId={selectedEventId}
      />
    );

  return null;
}

  // ⚠ FALLBACK SCREEN
  return (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center"
    }}>
      <Text>Loading App...</Text>
    </View>
  );
}
