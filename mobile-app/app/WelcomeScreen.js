import React from "react";
import {
View,
Text,
TouchableOpacity,
StyleSheet,
} from "react-native";

export default function WelcomeScreen({ setScreen }) {
return (
<View style={styles.container}>
<Text style={styles.title}>UIU Event Management System</Text>

  <Text style={styles.subtitle}>
    Select your user type
  </Text>

  <TouchableOpacity
    style={styles.button}
    onPress={() => setScreen("register")}
  >
    <Text style={styles.buttonText}>
      UIU Student
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.button}
    onPress={() => setScreen("guestRegister")}
  >
    <Text style={styles.buttonText}>
      Non-UIU User
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.loginButton}
    onPress={() => setScreen("login")}
  >
    <Text style={styles.buttonText}>
      Already Have an Account? Login
    </Text>
  </TouchableOpacity>
</View>

);
}

const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: "center",
alignItems: "center",
padding: 20,
backgroundColor: "#f5f5f5",
},

title: {
fontSize: 26,
fontWeight: "bold",
marginBottom: 10,
},

subtitle: {
fontSize: 16,
marginBottom: 30,
color: "#666",
},

button: {
width: "100%",
backgroundColor: "#FF7A00",
padding: 15,
borderRadius: 10,
marginBottom: 15,
alignItems: "center",
},

loginButton: {
width: "100%",
backgroundColor: "#4A90E2",
padding: 15,
borderRadius: 10,
marginTop: 10,
alignItems: "center",
},

buttonText: {
color: "#fff",
fontWeight: "bold",
fontSize: 16,
},
});
