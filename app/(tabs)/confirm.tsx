import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function RegistrationConfirmationScreen() {
  const router = useRouter();

  // Handler for the "Continue to Login" button
  const handleContinueToLogin = () => {
    router.push("/"); // Navigate back to login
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

        {/* Confirmation Content */}
        <View style={styles.contentContainer}>
          {/* Success Icon */}
          <Ionicons name="checkmark-circle-outline" size={70} color="#4CAF50" style={styles.successIcon} />

          {/* Title and Message */}
          <Text style={styles.confirmationTitle}>Registration Submitted!</Text>
          <Text style={styles.confirmationMessage}>
            Your account registration has been submitted for admin approval. You will receive an SMS notification once your account is activated.
          </Text>

          {/* Next Steps Block */}
          <View style={styles.nextStepsBlock}>
            <Text style={styles.nextStepsTitle}>Next Steps:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Admin will verify your ID within 24 hours</Text>
              <Text style={styles.bulletItem}>• You'll receive SMS confirmation when approved</Text>
              <Text style={styles.bulletItem}>• You can then login and book appointments</Text>
            </View>
          </View>
        </View>

        {/* Continue to Login Button */}
        <TouchableOpacity onPress={handleContinueToLogin} activeOpacity={0.8} style={styles.continueButtonWrapper}>
          <LinearGradient
            colors={['#4CAF50', '#2196F3']} 
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.continueButton}
          >
            <Text style={styles.continueButtonText}>Back to Login</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <View style={{height: 30}} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#F7F9FC' },
  container: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  headerBox: {
    width: '90%', borderRadius: 15, paddingVertical: 20, paddingHorizontal: 30,
    alignItems: 'center', marginBottom: 40, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5,
  },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { fontSize: 16, color: '#fff' },
  contentContainer: { width: '90%', maxWidth: 400, alignItems: 'center', marginBottom: 40 },
  successIcon: { marginBottom: 15 },
  confirmationTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  confirmationMessage: { fontSize: 14, color: '#4CAF50', textAlign: 'center', marginBottom: 30, lineHeight: 20 },
  nextStepsBlock: { width: '100%', backgroundColor: '#FFFACD', borderRadius: 8, padding: 15, borderLeftWidth: 5, borderColor: '#FFD700' },
  nextStepsTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  bulletList: { paddingLeft: 5 },
  bulletItem: { fontSize: 13, color: '#333', lineHeight: 18 },
  continueButtonWrapper: { width: '90%', maxWidth: 400, marginTop: 10 },
  continueButton: { width: '100%', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 8 },
  continueButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
