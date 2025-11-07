import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function BookingPatientInfoScreen() {
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleBookAppointment = () => {
    if (!fullName || !age || !phone) {
      alert("Please fill in all required patient details.");
      return;
    }

    // Navigate to final.tsx
    router.push("/final");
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
        {/* Gradient Header */}
        <LinearGradient
          colors={['#4CAF50', '#2196F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerBox}
        >
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>QuickCare</Text>
            <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
          </View>
        </LinearGradient>

        {/* Step Indicator */}
        <View style={styles.stepIndicator}>
          <Text style={styles.inactiveStep}>1</Text>
          <View style={styles.stepLine} />
          <Text style={styles.activeStep}>2</Text>
        </View>

        {/* Form Card */}
        <View style={styles.contentCard}>
          <Text style={styles.cardTitle}>Patient Information</Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Full Name"
            placeholderTextColor="#A9A9A9"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Age"
            placeholderTextColor="#A9A9A9"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
            maxLength={3}
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Phone Number"
            placeholderTextColor="#A9A9A9"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={13}
          />
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Footer with Black Button */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleBookAppointment} activeOpacity={0.8} style={styles.bookButtonWrapper}>
          <View style={styles.bookButton}>
            <Text style={styles.bookButtonText}>Book Appointment</Text>
          </View>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#F7F9FC' },
  container: { flexGrow: 1, alignItems: "center", padding: 20 },

  headerBox: {
    width: '110%',
    alignSelf: 'center',
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 30,
    alignItems: 'center',
    marginBottom: 40,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  backButton: { position: 'absolute', left: 20, padding: 10, zIndex: 1 },
  headerTextContainer: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { fontSize: 16, color: '#fff' },

  stepIndicator: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 30 },
  activeStep: { fontSize: 18, fontWeight: 'bold', color: '#fff', backgroundColor: '#007BFF', borderRadius: 15, width: 30, height: 30, textAlign: 'center', lineHeight: 30 },
  inactiveStep: { fontSize: 18, color: '#aaa', borderWidth: 1, borderColor: '#aaa', borderRadius: 15, width: 30, height: 30, textAlign: 'center', lineHeight: 30 },
  stepLine: { width: 80, height: 2, backgroundColor: '#aaa', marginHorizontal: 10 },

  contentCard: { width: '100%', maxWidth: 400, backgroundColor: '#fff', borderRadius: 10, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 5 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 20 },

  label: { alignSelf: 'flex-start', fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 5, marginTop: 10 },
  input: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15, fontSize: 16, borderWidth: 1, borderColor: '#eee', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 1, elevation: 2, marginBottom: 10 },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#F7F9FC', paddingHorizontal: 20, paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#eee', shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 5 },
  bookButtonWrapper: { width: '100%' },
  bookButton: { width: '100%', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }, // Black button
  bookButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
