import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const StatusTag = ({ status }: { status: string }) => {
  let color = '#ccc';
  if (status === 'Pending') color = '#FFD700';
  if (status === 'Completed') color = '#4CAF50';
  if (status === 'Cancelled') color = '#FF6347';

  return (
    <View style={[statusStyles.tagContainer, { backgroundColor: color }]}>
      <Text style={statusStyles.tagText}>{status}</Text>
    </View>
  );
};

const statusStyles = StyleSheet.create({
  tagContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  tagText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});

const BookingCard = ({ title, code, date, details, status }: any) => {
  return (
    <View style={cardStyles.card}>
      <View style={cardStyles.headerRow}>
        <Text style={cardStyles.title}>{title}</Text>
        <StatusTag status={status} />
      </View>
      <Text style={cardStyles.detailText}>Code: {code}</Text>
      {details && <Text style={cardStyles.detailText}>{details}</Text>}
      <Text style={cardStyles.detailText}>Date: {date}</Text>
    </View>
  );
};

const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
    width: '100%',
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#333', maxWidth: '70%' },
  detailText: { fontSize: 13, color: '#666', lineHeight: 18 },
});

export default function DashboardScreen() {
  const router = useRouter();

  const handleBookNewService = () => {
    router.push("/(tabs)/book"); 
  };

  const handleViewAllHistory = () => {
    router.push("/"); 
  };

  const activeBookings = [
    { title: 'General Check-up', code: 'HC2024001', date: '2024-01-15 at 10:30 AM', details: null, status: 'Pending' },
  ];

  const recentHistory = [
    { title: 'Medicine Request', code: 'MR2025024', date: 'High Blood Pressure Medicine', details: 'High Blood Pressure Medicine', status: 'Completed' },
    { title: 'Anti-Rabies Injection', code: 'AR2021015', date: '2021-09-15 at 3:30 PM', details: null, status: 'Cancelled' },
  ];

  return (
    <View style={styles.fullScreen}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.centeredContainer}>
          {/* Gradient Header */}
          <LinearGradient colors={['#4CAF50', '#2196F3']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.headerBox}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>QuickCare</Text>
              <Text style={styles.headerSubtitle}>Book Your Health Service</Text>
            </View>
          </LinearGradient>

          {/* Buttons Row */}
          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={handleBookNewService} style={styles.actionButton} activeOpacity={0.8}>
              <LinearGradient colors={['#007BFF', '#2196F3']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.bookButton}>
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.bookButtonText}>Book New Service</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleViewAllHistory} style={styles.actionButton} activeOpacity={0.8}>
              <View style={styles.historyButton}>
                <MaterialCommunityIcons name="history" size={20} color="#333" />
                <Text style={styles.historyButtonText}>View All History</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Active Bookings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Bookings</Text>
            {activeBookings.map((booking, idx) => <BookingCard key={idx} {...booking} />)}
          </View>

          {/* Recent History */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent History</Text>
            {recentHistory.map((booking, idx) => <BookingCard key={idx} {...booking} />)}
          </View>

        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
  );
}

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

  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  actionButton: { width: '48%', height: 60 },
  bookButton: { flex: 1, borderRadius: 10, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  bookButtonText: { color: '#fff', fontSize: 14, fontWeight: 'bold', marginLeft: 5 },
  historyButton: { flex: 1, borderRadius: 10, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', backgroundColor: '#EAEAEA', borderWidth: 1, borderColor: '#ddd' },
  historyButtonText: { color: '#333', fontSize: 14, fontWeight: 'bold', marginLeft: 5 },

  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
});
