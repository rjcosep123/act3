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

export default function VerificationScreen() {
  const [code, setCode] = useState("");
  const router = useRouter();

  // Handler for the main verification button
  const handleVerify = () => {
    // Validate the code: exactly 6 digits
    if (!/^\d{6}$/.test(code)) {
      Alert.alert("Invalid Code", "Please enter the 6-digit verification code.");
      return;
    }
    
    // Success: navigate to confirmation page
    router.push("/confirm"); // ✅ Navigate to confirm.tsx
  };

  // Handler for resending the code
  const handleResendCode = () => {
    Alert.alert("Resend", "New verification code has been sent.");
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
        {/* QuickCare Header Section */}
        <LinearGradient
          colors={['#4CAF50', '#2196F3']} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerBox}
        >
          <Text style={styles.headerTitle}>QuickCare</Text>
          <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
        </LinearGradient>

        {/* Verification Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.mainTitle}>Verification Code</Text>
          <Text style={styles.instructionText}>
            We sent a 6-digit code to your phone number
          </Text>

          <Text style={styles.label}>Enter 6-Digit Code</Text>
          <TextInput
            style={styles.input}
            placeholder="000000"
            placeholderTextColor="#A9A9A9"
            keyboardType="number-pad"
            value={code}
            onChangeText={setCode}
            maxLength={6}
            textAlign="center"
          />

          {/* Verify Button */}
          <TouchableOpacity onPress={handleVerify} activeOpacity={0.8} style={styles.verifyButtonWrapper}>
            <LinearGradient
              colors={['#4CAF50', '#2196F3']} 
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.verifyButton}
            >
              <Text style={styles.verifyButtonText}>Verify Phone Number</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Demo Code & Resend */}
          <View style={styles.infoBlock}>
            <Text style={styles.demoCodeText}>Demo Code: 123456</Text>
            <TouchableOpacity onPress={handleResendCode} style={styles.resendLink}>
              <Text style={styles.resendText}>Resend Code</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// --- Styles (same as your previous verify.tsx) ---
const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#F7F9FC' },
  container: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  headerBox: { width: '90%', borderRadius: 15, paddingVertical: 20, paddingHorizontal: 30, alignItems: 'center', marginBottom: 40, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { fontSize: 16, color: '#fff' },
  formContainer: { width: '90%', maxWidth: 400, alignItems: 'center' },
  mainTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  instructionText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 30 },
  label: { alignSelf: 'flex-start', fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 5 },
  input: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15, fontSize: 24, fontWeight: 'bold', borderWidth: 1, borderColor: '#eee', marginBottom: 40, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 1, elevation: 2 },
  verifyButtonWrapper: { width: '100%', marginVertical: 10 },
  verifyButton: { width: '100%', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 8 },
  verifyButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  infoBlock: { marginTop: 20, alignItems: 'center' },
  demoCodeText: { fontSize: 14, color: '#666', marginBottom: 10 },
  resendLink: { padding: 5 },
  resendText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
});
