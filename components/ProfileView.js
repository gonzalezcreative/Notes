import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileView() {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="person" size={64} color="#d1d5db" />
      </View>
      
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.description}>
        Manage your account settings
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});