import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppStatusBar from '../components/AppStatusBar'; // optional, if you have a common status bar

const DUMMY_DATA = [
  { id: '1', name: 'Wedding Saree' },
  { id: '2', name: 'Festival Saree' },
  { id: '3', name: 'Daily Wear Saree' },
  { id: '4', name: 'Silk Saree' },
  { id: '5', name: 'Cotton Saree' },
  { id: '6', name: 'Designer Saree' },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const filteredData = DUMMY_DATA.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.name}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Common status bar for the screen */}
      <AppStatusBar backgroundColor="#fff" barStyle="dark-content" />

      <View style={styles.container}>
        {/* TEXT INPUT SEARCH */}
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search sarees"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />

        <FlatList
          data={filteredData}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No results found</Text>
          }
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },

  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  searchInput: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    marginBottom: 16,
    backgroundColor: '#FAFAFA',
  },

  item: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F6E7EB',
    marginBottom: 10,
  },

  itemText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#333',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontFamily: 'Poppins-Regular',
    color: '#999',
  },
});
