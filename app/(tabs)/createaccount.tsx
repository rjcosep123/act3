import { Ionicons } from '@expo/vector-icons';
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

export default function RegistrationScreen() {
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [idType, setIdType] = useState("Select ID Type");
  const [idNumber, setIdNumber] = useState("");
  const [showPicker, setShowPicker] = useState(false); // dropdown visibility
  const router = useRouter();

  const idOptions = ["Driver’s License", "Passport", "National ID", "SSS ID", "Student ID"];

  const handleFileUpload = () => {
    Alert.alert("Action", "File upload not required — skipping for now.");
  };

  const handleContinue = () => {
    if (!fullName || !age || !phone || idType === "Select ID Type" || !idNumber) {
      Alert.alert("Error", "Please fill in all required fields (ID photo not required).");
      return;
    }

    Alert.alert("Success", "Registration data collected. Proceeding to verification.");
    router.push("/verify");
  };

  const handleBackToLogin = () => {
    router.push("/"); // Navigate back to login page
  };

  return (
    <KeyboardAvoidingView
      style={styles.fullScreen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <LinearGradient
          colors={['#4CAF50', '#2196F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerBox}
        >
          <Text style={styles.headerTitle}>QuickCare</Text>
          <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
        </LinearGradient>

        {/* Form Header */}
        <View style={styles.formHeader}>
          <Text style={styles.mainTitle}>Patient Information</Text>
          <Text style={styles.subTitle}>
            Fill in your details to create your patient account
          </Text>
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your Full Name"
            placeholderTextColor="#A9A9A9"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your Age"
            placeholderTextColor="#A9A9A9"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
            maxLength={3}
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="0909-123-4567"
            placeholderTextColor="#A9A9A9"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={13}
          />

          <Text style={styles.label}>Valid ID Type</Text>
          <TouchableOpacity
            style={styles.pickerInput}
            onPress={() => setShowPicker(!showPicker)}
          >
            <Text
              style={[
                styles.pickerText,
                idType === "Select ID Type" && styles.placeholderText,
              ]}
            >
              {idType}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#666" />
          </TouchableOpacity>

          {showPicker && (
            <View style={styles.dropdown}>
              {idOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    setIdType(option);
                    setShowPicker(false);
                  }}
                  style={styles.dropdownItem}
                >
                  <Text style={styles.dropdownText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.label}>ID Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter ID Number"
            placeholderTextColor="#A9A9A9"
            value={idNumber}
            onChangeText={setIdNumber}
          />

          <Text style={styles.label}>ID Photo (Optional)</Text>
          <TouchableOpacity onPress={handleFileUpload} style={styles.uploadArea}>
            <Ionicons name="cloud-upload-outline" size={40} color="#666" />
            <Text style={styles.uploadText}>Click to upload ID photo</Text>
            <Text style={styles.uploadSubText}>JPG, PNG up to 5MB</Text>
          </TouchableOpacity>
        </View>

        {/* Continue Button */}
        <TouchableOpacity onPress={handleContinue} activeOpacity={0.8} style={styles.continueButtonWrapper}>
          <LinearGradient
            colors={['#4CAF50', '#2196F3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.continueButton}
          >
            <Text style={styles.continueButtonText}>Continue to Verification</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Back to Login */}
        <TouchableOpacity onPress={handleBackToLogin} style={styles.backButton}>
          <Text style={styles.backText}>← Back to Login</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#F7F9FC' },
  container: { flexGrow: 1, alignItems: "center", padding: 20 },
  headerBox: {
    width: '100%', borderRadius: 15, paddingVertical: 20, paddingHorizontal: 30,
    alignItems: 'center', marginBottom: 40,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5,
  },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { fontSize: 16, color: '#fff' },
  formHeader: { width: '100%', alignItems: 'center', marginBottom: 30 },
  mainTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  subTitle: { fontSize: 14, color: '#666', textAlign: 'center', width: '70%' },
  formContainer: { width: '100%', maxWidth: 400 },
  label: { alignSelf: 'flex-start', fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 5, marginTop: 10 },
  input: {
    width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15,
    fontSize: 16, borderWidth: 1, borderColor: '#eee', marginBottom: 10,
  },
  pickerInput: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8,
    paddingHorizontal: 15, borderWidth: 1, borderColor: '#eee', marginBottom: 10,
  },
  pickerText: { fontSize: 16, color: '#333' },
  placeholderText: { color: '#A9A9A9' },
  dropdown: {
    width: '100%', backgroundColor: '#fff', borderRadius: 8,
    borderWidth: 1, borderColor: '#eee', marginBottom: 10,
  },
  dropdownItem: { paddingVertical: 12, paddingHorizontal: 15 },
  dropdownText: { fontSize: 16, color: '#333' },
  uploadArea: {
    marginTop: 20, padding: 30, borderWidth: 2, borderColor: '#ccc',
    borderStyle: 'dashed', borderRadius: 10, alignItems: 'center', marginBottom: 30,
  },
  uploadText: { fontSize: 16, fontWeight: '600', color: '#666', marginTop: 10 },
  uploadSubText: { fontSize: 12, color: '#999' },
  continueButtonWrapper: { width: '100%', marginTop: 10 },
  continueButton: {
    width: '100%', height: 50, borderRadius: 10, justifyContent: 'center',
    alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 5, elevation: 8,
  },
  continueButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  backButton: { marginTop: 20 },
  backText: { color: '#2196F3', fontSize: 16, fontWeight: '500' },
});
