import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.settingItem}>
        <Ionicons name="color-palette-outline" size={24} color="#3b82f6" />
        <Text style={styles.settingText}>Apariencia</Text>
        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" style={styles.arrow} />
      </View>
      <View style={styles.settingItem}>
        <Ionicons name="notifications-outline" size={24} color="#10b981" />
        <Text style={styles.settingText}>Notificaciones</Text>
        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" style={styles.arrow} />
      </View>
      <View style={styles.settingItem}>
        <Ionicons name="lock-closed-outline" size={24} color="#f59e0b" />
        <Text style={styles.settingText}>Privacidad y Seguridad</Text>
        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" style={styles.arrow} />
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
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  settingText: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    marginLeft: 16,
  },
  arrow: {
    marginLeft: 'auto',
  }
});
