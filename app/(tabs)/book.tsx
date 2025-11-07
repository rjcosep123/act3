import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- Service Data ---
const services = [
  { id: 'general', name: 'General Check-up', duration: '30 mins', icon: 'stethoscope', iconType: 'MaterialCommunity' },
  { id: 'rabies', name: 'Anti-Rabies Injection', duration: '15 mins', icon: 'medical-syringe', iconType: 'MaterialCommunity' },
  { id: 'medicine', name: 'Medicine Request', duration: '20 mins', icon: 'link', iconType: 'Ionicons' },
  { id: 'circumcision', name: 'Circumcision', duration: '45 mins', icon: 'scissors-cutting', iconType: 'MaterialCommunity' },
];

// --- Medicine Type Data ---
const medicineTypes = [
  { id: 'high_bp', name: 'High Blood Pressure Medicine' },
  { id: 'diabetic', name: 'Diabetic Medicine' },
  { id: 'pain', name: 'Pain Reliever' },
];

// --- ServiceRadioButton Component ---
type ServiceRadioButtonProps = {
  service: typeof services[0];
  isSelected: boolean;
  onPress: (id: string) => void;
};

const ServiceRadioButton: React.FC<ServiceRadioButtonProps> = ({ service, isSelected, onPress }) => {
  const getIcon = (iconName: string, type: string) => {
    switch (type) {
      case 'MaterialCommunity':
        return <MaterialCommunityIcons name={iconName as keyof typeof MaterialCommunityIcons.glyphMap} size={20} color="#007BFF" />;
      case 'Ionicons':
        return <Ionicons name={iconName as keyof typeof Ionicons.glyphMap} size={20} color="#007BFF" />;
      default:
        return null;
    }
  };

  return (
    <TouchableOpacity style={radioButtonStyles.container} onPress={() => onPress(service.id)}>
      <View style={radioButtonStyles.leftContent}>
        <View style={radioButtonStyles.radioOuter}>
          {isSelected && <View style={radioButtonStyles.radioInner} />}
        </View>
        <View>
          <Text style={radioButtonStyles.serviceName}>{service.name}</Text>
          <Text style={radioButtonStyles.serviceDuration}>
            <Ionicons name="time-outline" size={12} color="#666" /> {service.duration}
          </Text>
        </View>
      </View>
      <View style={radioButtonStyles.rightIcon}>
        {getIcon(service.icon, service.iconType)}
      </View>
    </TouchableOpacity>
  );
};

const radioButtonStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 4,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#007BFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#007BFF',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  serviceDuration: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  rightIcon: {
    padding: 5,
  },
});

// --- Main Component ---
export default function ChooseServiceScreen() {
  const [selectedService, setSelectedService] = useState('medicine');
  const [selectedMedicine, setSelectedMedicine] = useState('diabetic');
  const router = useRouter();

  const handleServiceSelect = (id: string) => setSelectedService(id);
  const handleMedicineSelect = (id: string) => setSelectedMedicine(id);

  const handleContinue = () => {
    // Navigate to info.tsx
    router.push("/info");
  };

  return (
    <View style={styles.fullScreen}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.centeredContainer}>
          {/* Gradient Header */}
          <LinearGradient
            colors={['#4CAF50', '#2196F3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.headerBox}
          >
            <TouchableOpacity onPress={() => router.push("/explore")} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>QuickCare</Text>
              <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
            </View>
          </LinearGradient>

          {/* Step Indicator */}
          <View style={styles.stepIndicator}>
            <Text style={styles.activeStep}>1</Text>
            <View style={styles.stepLine} />
            <Text style={styles.inactiveStep}>2</Text>
          </View>

          {/* Content Card */}
          <View style={styles.contentCard}>
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons name="stethoscope" size={24} color="#333" />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={styles.cardTitle}>Choose Your Service</Text>
                <Text style={styles.cardSubtitle}>Select the health service you need</Text>
              </View>
            </View>

            {/* Service List */}
            <View style={styles.serviceList}>
              {services.map(service => (
                <ServiceRadioButton
                  key={service.id}
                  service={service}
                  isSelected={selectedService === service.id}
                  onPress={handleServiceSelect}
                />
              ))}
            </View>

            {/* Medicine Selector */}
            {selectedService === 'medicine' && (
              <View style={styles.medicineSelector}>
                <Text style={styles.medicineSelectorTitle}>Select Medicine Type</Text>
                {medicineTypes.map(med => (
                  <TouchableOpacity
                    key={med.id}
                    style={[styles.dropdownOption, selectedMedicine === med.id && styles.dropdownOptionActive]}
                    onPress={() => handleMedicineSelect(med.id)}
                  >
                    <Text style={[styles.dropdownOptionText, selectedMedicine === med.id && styles.dropdownOptionActiveText]}>
                      {med.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleContinue} activeOpacity={0.8} style={styles.continueButtonWrapper}>
          <View style={styles.continueButton}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#F7F9FC' },
  scrollContainer: { flexGrow: 1 },
  centeredContainer: { flex: 1, justifyContent: 'center', padding: 20 },

  headerBox: {
    width: '110%',
    alignSelf: 'center',
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 30,
    alignItems: 'center',
    marginBottom: 20,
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

  stepIndicator: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  activeStep: { fontSize: 18, fontWeight: 'bold', color: '#fff', backgroundColor: '#007BFF', borderRadius: 15, width: 30, height: 30, textAlign: 'center', lineHeight: 30 },
  inactiveStep: { fontSize: 18, color: '#aaa', borderWidth: 1, borderColor: '#aaa', borderRadius: 15, width: 30, height: 30, textAlign: 'center', lineHeight: 30 },
  stepLine: { width: 80, height: 2, backgroundColor: '#aaa', marginHorizontal: 10 },

  contentCard: { width: '100%', backgroundColor: '#fff', borderRadius: 10, padding: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 5 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 15 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  cardSubtitle: { fontSize: 13, color: '#666', marginTop: 2 },
  serviceList: { marginBottom: 20 },
  medicineSelector: { padding: 15, backgroundColor: '#E6F0FF', borderRadius: 10, marginBottom: 20 },
  medicineSelectorTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 10 },
  dropdownOption: { padding: 12, backgroundColor: '#fff', marginBottom: 5, borderRadius: 8 },
  dropdownOptionActive: { backgroundColor: '#007BFF' },
  dropdownOptionText: { fontSize: 15, color: '#333' },
  dropdownOptionActiveText: { color: '#fff', fontWeight: 'bold' },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#F7F9FC', paddingHorizontal: 20, paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#eee' },
  continueButtonWrapper: { width: '100%' },
  continueButton: { width: '100%', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  continueButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
