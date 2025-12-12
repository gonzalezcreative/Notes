import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width: screenWidth } = Dimensions.get('window');

export default function NoteList({ items, onUpdateItem, onDeleteItem, onAddNew }) {
  const [focusedId, setFocusedId] = useState(null);
  const inputRefs = useRef({});

  const handleTextChange = (id, text) => {
    onUpdateItem(id, { text });
  };

  const handleItemPress = (id) => {
    const item = items.find(i => i.id === id);
    if (item && item.text.trim() !== '') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onUpdateItem(id, { isCheckbox: true });
    }
  };

  const handleCheckboxToggle = (id) => {
    const item = items.find(i => i.id === id);
    if (item) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onUpdateItem(id, { isCompleted: !item.isCompleted });
    }
  };

  const handleSubmitEditing = (id, index) => {
    if (index === items.length - 1) {
      onAddNew();
      // Focus the new input after a short delay
      setTimeout(() => {
        const newItemId = items[items.length]?.id;
        if (newItemId && inputRefs.current[newItemId]) {
          inputRefs.current[newItemId].focus();
        }
      }, 100);
    }
  };

  const handleDeletePress = (id) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onDeleteItem(id);
  };

  // Create lined background pattern
  const lineHeight = 40;
  const numberOfLines = Math.ceil(600 / lineHeight);
  const lines = Array.from({ length: numberOfLines }, (_, i) => i);

  return (
    <View style={styles.container}>
      {/* Content Container with Lines and Items */}
      <View style={styles.contentContainer}>
        {/* Lined background */}
        <View style={styles.linesContainer}>
          {lines.map((line) => (
            <View
              key={line}
              style={[styles.line, { top: line * lineHeight + lineHeight }]}
            />
          ))}
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.itemsContainer}>
            {items.map((item, index) => (
              <View key={item.id} style={styles.itemRow}>
                {item.isCheckbox && item.text.trim() !== '' ? (
                  <>
                    <TouchableOpacity
                      onPress={() => handleCheckboxToggle(item.id)}
                      style={[
                        styles.checkbox,
                        item.isCompleted && styles.checkboxCompleted
                      ]}
                    >
                      {item.isCompleted && (
                        <Ionicons name="checkmark" size={16} color="#ffffff" />
                      )}
                    </TouchableOpacity>
                    <Text
                      style={[
                        styles.itemText,
                        item.isCompleted && styles.itemTextCompleted
                      ]}
                    >
                      {item.text}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleDeletePress(item.id)}
                      style={styles.deleteButton}
                    >
                      <Ionicons name="close" size={16} color="#9ca3af" />
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <View style={styles.checkboxPlaceholder} />
                    <TextInput
                      ref={(ref) => inputRefs.current[item.id] = ref}
                      value={item.text}
                      onChangeText={(text) => handleTextChange(item.id, text)}
                      onFocus={() => setFocusedId(item.id)}
                      onBlur={() => setFocusedId(null)}
                      onSubmitEditing={() => handleSubmitEditing(item.id, index)}
                      placeholder={index === 0 ? "Start typing..." : ""}
                      placeholderTextColor="#9ca3af"
                      style={[
                        styles.textInput,
                        focusedId === item.id && styles.textInputFocused
                      ]}
                      returnKeyType="next"
                      blurOnSubmit={false}
                    />
                    <TouchableOpacity
                      onPress={() => handleItemPress(item.id)}
                      style={styles.tapArea}
                    />
                    {item.text.trim() !== '' && (
                      <TouchableOpacity
                        onPress={() => handleDeletePress(item.id)}
                        style={styles.deleteButton}
                      >
                        <Ionicons name="close" size={16} color="#9ca3af" />
                      </TouchableOpacity>
                    )}
                  </>
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
  },
  linesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  line: {
    position: 'absolute',
    left: '5%',
    right: '5%',
    height: 1,
    backgroundColor: '#161616',
  },
  scrollView: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  itemsContainer: {
    paddingHorizontal: '5%',
    paddingTop: 10,
    paddingBottom: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 40,
    marginBottom: 8,
    position: 'relative',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: '#000000',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  checkboxPlaceholder: {
    width: 18,
    height: 18,
    marginRight: 12,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#9ca3af',
    fontStyle: 'italic',
    lineHeight: 20,
    fontFamily: 'serif',
  },
  itemTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#9ca3af',
    fontStyle: 'italic',
    lineHeight: 20,
    paddingVertical: 0,
    borderBottomWidth: 0,
    fontFamily: 'serif',
  },
  textInputFocused: {
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  tapArea: {
    position: 'absolute',
    top: 0,
    left: 32,
    right: 40,
    bottom: 0,
  },
  deleteButton: {
    padding: 4,
    marginLeft: 8,
  },
});