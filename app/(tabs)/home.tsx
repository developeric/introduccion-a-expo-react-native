import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Ionicons name="planet" size={48} color="#3b82f6" />
        </View>
        <Text style={styles.title}>¡Bienvenido, {name || 'Usuario'}!</Text>
        <Text style={styles.subtitle}>Esta es tu pantalla principal.</Text>
      </View>
      
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Ionicons name="stats-chart" size={32} color="#10b981" />
          <Text style={styles.cardTitle}>Estadísticas</Text>
          <Text style={styles.cardText}>Todo se ve excelente hoy.</Text>
        </View>
        <View style={styles.card}>
          <Ionicons name="notifications" size={32} color="#f59e0b" />
          <Text style={styles.cardTitle}>Novedades</Text>
          <Text style={styles.cardText}>Tienes 3 mensajes nuevos.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  cardContainer: {
    gap: 16,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },
  cardText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
  }
});
