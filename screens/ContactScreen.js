import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AppButton from "../components/Components/AppButton";

export default function ContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const [focusedField, setFocusedField] = useState(null);

  const validateForm = () => {
    let valid = true;
    let newErrors = { name: "", email: "", message: "" };

    if (!name.trim()) {
      newErrors.name = "Name is required.";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email address is required.";
      valid = false;
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
      valid = false;
    }

    if (!message.trim()) {
      newErrors.message = "Message cannot be empty.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      Alert.alert(
        "Success 🎉",
        `Thank you ${name}, your message has been sent successfully!`,
      );

      setName("");
      setEmail("");
      setMessage("");
      setErrors({ name: "", email: "", message: "" });
    } else {
      console.log("Form validation failed. Blocked from submission.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.heading}>Send us an email</Text>
          <Text style={styles.subheading}>
            Use the form to send us a message, it's ALIVE and PHP powered behind
            the scenes!
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === "name" && styles.inputFocused,
              errors.name ? styles.inputError : null,
            ]}
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            placeholder="Your Name"
            placeholderTextColor="#aaa"
            onFocus={() => setFocusedField("name")}
            onBlur={() => setFocusedField(null)}
          />
          {errors.name ? (
            <Text style={styles.errorText}>{errors.name}</Text>
          ) : null}

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[
              styles.input,
              focusedField === "email" && styles.inputFocused,
              errors.email ? styles.inputError : null,
            ]}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            placeholder="Your Email"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
          />
          {errors.email ? (
            <Text style={styles.errorText}>{errors.email}</Text>
          ) : null}

          <Text style={styles.label}>Message</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              focusedField === "message" && styles.inputFocused,
              errors.message ? styles.inputError : null,
            ]}
            value={message}
            onChangeText={(text) => {
              setMessage(text);
              if (errors.message) setErrors({ ...errors, message: "" });
            }}
            placeholder="Write your message here..."
            placeholderTextColor="#aaa"
            multiline
            numberOfLines={4}
            onFocus={() => setFocusedField("message")}
            onBlur={() => setFocusedField(null)}
          />
          {errors.message ? (
            <Text style={styles.errorText}>{errors.message}</Text>
          ) : null}

          <View style={styles.buttonContainer}>
            <AppButton title="SUBMIT" color="#27ae60" onPress={handleSubmit} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: "#f8f9fa", flexGrow: 1 },
  headerContainer: { marginBottom: 24 },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 6,
  },
  subheading: { fontSize: 14, color: "#6c757d", lineHeight: 20 },
  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#495057",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  input: {
    borderWidth: 1,
    borderColor: "#dee2e6",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#212529",
  },
  inputFocused: { borderColor: "#27ae60", borderWidth: 1.5 },
  inputError: { borderColor: "#dc3545", borderWidth: 1.5 }, // لون أحمر عند الخطأ
  errorText: {
    color: "#dc3545",
    fontSize: 12,
    marginTop: -15,
    marginBottom: 15,
    fontWeight: "600",
  }, // نص الخطأ تحت الـ Input
  textArea: { height: 100, textAlignVertical: "top", paddingTop: 12 },
  buttonContainer: { marginTop: 10 },
});
