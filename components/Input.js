import React, { useState } from "react";
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from "react-native";

export default function Input(props) {

  
  const [newTodoText, setNewTodoText] = useState("");

  return (
    <View style={styles.container}>
  
            <TextInput
            style={styles.input}
            onChangeText={setNewTodoText}
            value={newTodoText}
            placeholder="Add a new task..."
            placeholderTextColor="#999"
            onSubmitEditing={()=>{props.addNewTodo(newTodoText);setNewTodoText("")}}
            />
            <TouchableOpacity style={styles.addButton} onPress={()=>{props.addNewTodo(newTodoText);setNewTodoText("")}}>
            <Text style={styles.plusIcon}>+</Text>
            </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom:  1 , 
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  addButton: {
    width: 50,
    height: 50,
    backgroundColor: '#007AFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  plusIcon: {
    fontSize: 30,
    color: '#fff',
    marginTop: -2,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontStyle: 'italic',
    fontSize: 16,
  }
});