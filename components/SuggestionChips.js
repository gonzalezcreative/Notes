import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import * as Haptics from 'expo-haptics';

export default function SuggestionChips({ currentItems, onAddSuggestion }) {
  const suggestions = useMemo(() => {
    const currentText = currentItems.map(item => item.text.toLowerCase()).join(' ');
    
    const grocerySuggestions = ['cebolla', 'tomate', 'tortilla', 'cilantro', 'aguacate', 'limón'];
    const todoSuggestions = ['meeting', 'call', 'email', 'review', 'follow up', 'send'];
    const defaultSuggestions = ['note', 'idea', 'reminder', 'task', 'important', 'urgent'];

    // Check if current content suggests groceries
    if (currentText.includes('grocery') || 
        currentText.includes('cebolla') || 
        currentText.includes('tomate') || 
        currentText.includes('cilantro') ||
        currentText.includes('shrimp') ||
        currentText.includes('tortilla')) {
      return grocerySuggestions.filter(suggestion => 
        !currentItems.some(item => item.text.toLowerCase().includes(suggestion))
      );
    }

    // Check if current content suggests todos
    if (currentText.includes('todo') || 
        currentText.includes('meeting') || 
        currentText.includes('work') ||
        currentText.includes('call')) {
      return todoSuggestions.filter(suggestion => 
        !currentItems.some(item => item.text.toLowerCase().includes(suggestion))
      );
    }

    // Default suggestions
    return defaultSuggestions.filter(suggestion => 
      !currentItems.some(item => item.text.toLowerCase().includes(suggestion))
    );
  }, [currentItems]);

  const handleSuggestionPress = (suggestion) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onAddSuggestion(suggestion);
  };

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {suggestions.slice(0, 5).map((suggestion) => (
          <TouchableOpacity
            key={suggestion}
            onPress={() => handleSuggestionPress(suggestion)}
            style={styles.chip}
            activeOpacity={0.7}
          >
            <Text style={styles.chipText}>{suggestion}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: '5%',
    paddingBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '300',
    color: '#9ca3af',
    fontStyle: 'italic',
    fontFamily: 'serif',
  },
});