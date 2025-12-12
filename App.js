import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import Svg, { Polygon } from 'react-native-svg';
import Header from './components/Header';
import NoteList from './components/NoteList';
import SuggestionChips from './components/SuggestionChips';
import BottomNav from './components/BottomNav';
import PaywallModal from './components/PaywallModal';
import ProfileView from './components/ProfileView';

const { width } = Dimensions.get('window');

export default function App() {
  const [currentList, setCurrentList] = useState([
    { id: '1', text: '', isCompleted: false, isCheckbox: false }
  ]);
  const [listTitle, setListTitle] = useState('');
  const [showPaywall, setShowPaywall] = useState(false);
  const [activeView, setActiveView] = useState('list');

  // Auto-generate list title based on content
  useEffect(() => {
    const nonEmptyItems = currentList.filter(item => item.text.trim() !== '');
    if (nonEmptyItems.length > 0) {
      const firstItem = nonEmptyItems[0].text.toLowerCase();
      const topic = detectTopic(firstItem);
      const date = new Date();
      const formattedDate = `${date.getMonth() + 1}/${date.getDate()}`;
      setListTitle(`${topic} ${formattedDate}`);
    } else {
      setListTitle('new list');
    }
  }, [currentList]);

  const detectTopic = (text) => {
    const groceryKeywords = ['cebolla', 'tomate', 'tortilla', 'cilantro', 'shrimp', 'milk', 'bread', 'cheese'];
    const todoKeywords = ['meeting', 'call', 'email', 'work', 'project'];
    
    if (groceryKeywords.some(keyword => text.includes(keyword))) {
      return 'grocery';
    } else if (todoKeywords.some(keyword => text.includes(keyword))) {
      return 'todo';
    }
    return 'notes';
  };

  const addNewItem = () => {
    const newItem = {
      id: Date.now().toString(),
      text: '',
      isCompleted: false,
      isCheckbox: false
    };
    setCurrentList([...currentList, newItem]);
  };

  const updateItem = (id, updates) => {
    setCurrentList(currentList.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteItem = (id) => {
    if (currentList.length > 1) {
      setCurrentList(currentList.filter(item => item.id !== id));
    }
  };

  const addSuggestion = (suggestion) => {
    const lastEmptyItem = currentList.find(item => item.text.trim() === '');
    if (lastEmptyItem) {
      updateItem(lastEmptyItem.id, { text: suggestion });
    } else {
      const newItem = {
        id: Date.now().toString(),
        text: suggestion,
        isCompleted: false,
        isCheckbox: false
      };
      setCurrentList([...currentList, newItem]);
    }
    addNewItem();
  };

  const handleNavClick = (view) => {
    if (view === 'all') {
      setShowPaywall(true);
    } else {
      setActiveView(view);
    }
  };

  const createNewList = () => {
    setCurrentList([{ id: Date.now().toString(), text: '', isCompleted: false, isCheckbox: false }]);
    setActiveView('list');
  };

  return (
    <View style={styles.container}>
      <ExpoStatusBar style="light" backgroundColor="#161616" />
      <StatusBar barStyle="light-content" backgroundColor="#161616" />
      
      <Header />
      
      {/* Ribbed Edge */}
      <View style={styles.ribbedEdgeContainer}>
        <Image 
          source={require('./assets/ribbed.png')}
          style={styles.ribbedEdge}
          resizeMode="stretch"
        />
      </View>
      
      <View style={styles.notepadContainer}>
        {/* Notepad Header */}
        <View style={styles.notepadHeader}>
          <Text style={styles.listTitle}>{listTitle}</Text>
        </View>

        {/* Notepad Content with Lines */}
        <View style={styles.notepadContent}>
          {activeView === 'list' && (
            <NoteList 
              items={currentList}
              onUpdateItem={updateItem}
              onDeleteItem={deleteItem}
              onAddNew={addNewItem}
            />
          )}
          
          {activeView === 'profile' && <ProfileView />}
        </View>

        {/* Suggestion Chips */}
        {activeView === 'list' && (
          <SuggestionChips 
            currentItems={currentList}
            onAddSuggestion={addSuggestion}
          />
        )}
      </View>

      {/* Bottom Navigation */}
      <BottomNav 
        activeView={activeView}
        onNavClick={handleNavClick}
        onNewList={createNewList}
      />

      {/* Paywall Modal */}
      <PaywallModal 
        visible={showPaywall}
        onClose={() => setShowPaywall(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#161616',
    height: '100%',
    width: '100%',
  },
  ribbedEdgeContainer: {
    width: '100%',
    height: 30,
  },
  ribbedEdge: {
    width: '100%',
    height: 30,
    tintColor: '#eeeeee',
  },
  notepadContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#eeeeee',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginTop: -1,
  },
  notepadHeader: {
    padding: 10,
    backgroundColor: '#eeeeee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '300',
    fontStyle: 'italic',
    color: '#9ca3af',
    fontFamily: 'serif',
  },
  notepadContent: {
    flex: 1,
    backgroundColor: '#eeeeee',
    paddingBottom: 100,
  },
});