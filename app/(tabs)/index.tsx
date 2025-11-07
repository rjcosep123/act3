import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function PatientLoginScreen() {
  const [phone, setPhone] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const router = useRouter();

  // ✅ Login button handler
  const handleLogin = () => {
    if (!/^\d{10,}$/.test(phone)) {
      Alert.alert("Invalid Phone Number", "Please enter a valid phone number.");
      return;
    }
    if (!/^\d{6}$/.test(verificationCode)) {
      Alert.alert("Invalid Code", "Please enter a valid 6-digit verification code.");
      return;
    }

    // Navigate to explore after login
    router.push("/explore");
  };

  // ✅ Go to Create Account screen
  const handleCreateAccount = () => {
    router.push("/createaccount");
  };

  // Forgot password handler (for now just alert)
  const handleForgotPassword = () => {
    Alert.alert("Navigation", "Go to Forgot Password screen");
  };

  return (
    <KeyboardAvoidingView 
      style={styles.fullScreen} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView 
        contentContainerStyle={styles.container} 
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <LinearGradient
          colors={['#4CAF50', '#2196F3']} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerBox}
        >
          <Text style={styles.headerTitle}>QuickCare</Text>
          <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
        </LinearGradient>

        {/* Login Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.loginTitle}>Patient Login</Text>
          <Text style={styles.instructionText}>
            Enter your phone number and verification code to access health services
          </Text>

          {/* Phone Number Input */}
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="09361232413"
            placeholderTextColor="#A9A9A9"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={11}
          />

          {/* Verification Code Input */}
          <Text style={styles.label}>Verification Code</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 6-digit code"
            placeholderTextColor="#A9A9A9"
            keyboardType="number-pad"
            value={verificationCode}
            onChangeText={setVerificationCode}
            maxLength={6}
            secureTextEntry={false}
          />

          {/* Login Button */}
          <TouchableOpacity onPress={handleLogin} activeOpacity={0.8} style={styles.loginButtonWrapper}>
            <LinearGradient
              colors={['#4CAF50', '#2196F3']} 
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.loginButton}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          {/* Create Account Section */}
          <View style={styles.accountPrompt}>
            <Text style={styles.promptText}>Don't have an account yet?</Text>
            <TouchableOpacity onPress={handleCreateAccount} activeOpacity={0.8} style={styles.createAccountButton}>
              <Text style={styles.createAccountButtonText}>Create Account</Text>
            </TouchableOpacity>
          </View>

          {/* Forgot Password Link */}
          <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotPasswordLink}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  fullScreen: { 
    flex: 1, 
    backgroundColor: '#F7F9FC', 
  },
  container: { 
    flexGrow: 1, 
    justifyContent: "center", 
    alignItems: "center",     
    padding: 20, 
  },
  
  headerBox: {
    width: '90%', 
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 30,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
  },

  formContainer: {
    width: '90%', 
    maxWidth: 400, 
    alignItems: 'center',
  },
  loginTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  input: {
    width: '100%', 
    height: 50,
    backgroundColor: '#fff', 
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  loginButtonWrapper: {
    width: '100%', 
    marginVertical: 10,
  },
  loginButton: {
    width: '100%', 
    height: 50,
    borderRadius: 10, 
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  accountPrompt: {
    marginTop: 20,
    alignItems: 'center',
    width: '100%',
  },
  promptText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  createAccountButton: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', 
    borderWidth: 1,
    borderColor: '#ddd', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  createAccountButtonText: {
    color: '#333', 
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgotPasswordLink: {
    marginTop: 20,
    padding: 10,
  },
  forgotPasswordText: {
    fontSize: 16,
    color: '#666',
  },
});
