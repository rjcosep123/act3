import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const confirmationCode = "MR-2025-001"; 

  const handleBookAnotherService = () => {
    router.push("/explore");
  };

  return (
    <View style={styles.fullScreen}>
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
          <Text style={styles.headerTitle}>QuickCare</Text>
          <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
        </LinearGradient>

        {/* Step Indicator */}
        <View style={styles.stepIndicator}>
          <Text style={styles.inactiveStep}>1</Text>
          <View style={styles.stepLine} />
          <Text style={styles.activeStep}>2</Text>
        </View>

        {/* Confirmation Card */}
        <View style={styles.contentCard}>
          <View style={styles.confirmationBlock}>
            <Ionicons name="checkmark-circle-outline" size={50} color="#4CAF50" />
            <Text style={styles.cardTitle}>Booking Confirmed!</Text>
            <View style={styles.codeBox}>
              <Text style={styles.codeLabel}>Your Confirmation Code:</Text>
              <Text style={styles.confirmationCodeText}>{confirmationCode}</Text>
            </View>
            <Text style={styles.instructionText}>
              Present this code and your valid ID at the health center to receive your service.
            </Text>
          </View>
        </View>

        <View style={{height: 30}} />
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleBookAnotherService} activeOpacity={0.8} style={styles.bookButtonWrapper}>
          <View style={[styles.bookButton, { backgroundColor: '#000' }]}>
            <Text style={styles.bookButtonText}>Book Another Service</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#F7F9FC' },
  container: { flexGrow: 1, alignItems: "center", padding: 20 },

  headerBox: {
    width: '100%', 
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
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { fontSize: 16, color: '#fff' },

  stepIndicator: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 30 },
  activeStep: { fontSize: 18, fontWeight: 'bold', color: '#fff', backgroundColor: '#007BFF', borderRadius: 15, width: 30, height: 30, textAlign: 'center', lineHeight: 30 },
  inactiveStep: { fontSize: 18, color: '#aaa', borderWidth: 1, borderColor: '#aaa', borderRadius: 15, width: 30, height: 30, textAlign: 'center', lineHeight: 30 },
  stepLine: { width: 80, height: 2, backgroundColor: '#aaa', marginHorizontal: 10 },

  contentCard: { width: '100%', maxWidth: 400, backgroundColor: '#fff', borderRadius: 10, padding: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 5 },
  confirmationBlock: { backgroundColor: '#E8F5E9', padding: 20, borderRadius: 8, alignItems: 'center' },
  cardTitle: { fontSize: 22, fontWeight: 'bold', color: '#4CAF50', marginTop: 10, marginBottom: 20 },

  codeBox: { backgroundColor: '#F7FBF7', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#D4EAD4', marginBottom: 15, alignItems: 'center', width: '100%' },
  codeLabel: { fontSize: 14, color: '#333', marginBottom: 5 },
  confirmationCodeText: { fontSize: 28, fontWeight: 'bold', color: '#333' },

  instructionText: { fontSize: 14, color: '#4CAF50', textAlign: 'center', lineHeight: 20, width: '90%' },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#F7F9FC', paddingHorizontal: 20, paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#eee', shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 5 },
  bookButtonWrapper: { width: '100%' },
  bookButton: { width: '100%', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 8 },
  bookButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
