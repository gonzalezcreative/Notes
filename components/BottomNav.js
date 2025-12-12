import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function BottomNav({ activeView, onNavClick, onNewList }) {
  const handlePress = (action, view) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (action === 'new') {
      onNewList();
    } else {
      onNavClick(view);
    }
  };

  return (
    <View style={styles.nav}>
      <TouchableOpacity
        onPress={() => handlePress('nav', 'all')}
        style={styles.navButton}
        activeOpacity={0.7}
      >
        <Ionicons name="menu" size={24} color="#ffffff" />
        <Text style={styles.navText}>all lists</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        onPress={() => handlePress('new')}
        style={styles.navButton}
        activeOpacity={0.7}
      >
        <Ionicons name="add" size={24} color="#ffffff" />
        <Text style={styles.navText}>new list</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        onPress={() => handlePress('nav', 'profile')}
        style={[
          styles.navButton,
          activeView === 'profile' && styles.navButtonActive
        ]}
        activeOpacity={0.7}
      >
        <Ionicons name="person" size={24} color="#ffffff" />
        <Text style={styles.navText}>profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  navButton: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  navButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  navText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '300',
    marginTop: 4,
    fontFamily: 'sans-serif',
  },
});