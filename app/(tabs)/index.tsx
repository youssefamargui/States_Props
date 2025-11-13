import { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, Button, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type NameItem = {
  id: string;
  text: string;
};

export default function ListeNoms() {
  const [names, setNames] = useState<NameItem[]>([]);
  const [inputText, setInputText] = useState('');
  const [nextId, setNextId] = useState(1);

  const addName = () => {
    if (inputText.trim() === '') return;
    
    const newName: NameItem = {
      id: nextId.toString(),
      text: inputText.trim(),
    };
    
    setNames([...names, newName]);
    setInputText('');
    setNextId(nextId + 1);
  };

  const removeName = (id: string) => {
    setNames(names.filter(name => name.id !== id));
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Liste des Noms
      </ThemedText>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Entrez un nom"
          placeholderTextColor="#999"
        />
        <Button title="Ajouter" onPress={addName} />
      </View>
      
      <FlatList
        data={names}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.nameItem}>
            <ThemedText style={styles.nameText}>{item.text}</ThemedText>
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => removeName(item.id)}
            >
              <ThemedText style={styles.deleteButtonText}>×</ThemedText>
            </TouchableOpacity>
          </View>
        )}
        style={styles.list}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: 'white',
  },
  list: {
    flex: 1,
  },
  nameItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: 'white',
    borderRadius: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  nameText: {
    fontSize: 16,
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ff6b6b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 20,
    lineHeight: 20,
    fontWeight: 'bold',
  },
});
