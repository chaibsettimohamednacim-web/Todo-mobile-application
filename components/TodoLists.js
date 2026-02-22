import React, { useContext, useState } from "react";
import { FlatList, View, StyleSheet, Text, Alert } from 'react-native';

import { createTodoList, deleteTodoList } from '../API/todoList';
import TodoListItem from './TodoListItem';
import { TokenContext, UsernameContext, TodoListsContext, TodoListItemsContext } from '../Context/Context';
import Input from "./Input";
import { ProgressBar } from './ProgressBar';

export default function TodoLists(props) {
  
  const [token] = useContext(TokenContext);
  const [username] = useContext(UsernameContext);
  const [todoLists, setTodoLists] = useContext(TodoListsContext);
  const [todoListItems, setTodoListItems] = useContext(TodoListItemsContext);
  const [error, setError] = useState("");

  const addNewTodo = async (newTitle) => {
    if (!newTitle.trim()){
      setError("Please enter a valid TodoList name") 
      return;
    }
    setError("") 
    const newList = await createTodoList(username, newTitle, token);
    setTodoLists(prev => [...prev, newList]);
    setTodoListItems(prev => ({
      ...prev,
      [newList.id]: { title: newList.title, todos: [] }
    }));
  };

  const deleteList = async (id) => {
    await deleteTodoList(id, token);
    setTodoLists(prev => prev.filter(list => list.id !== id));
    setTodoListItems(prev => {
      const newItems = { ...prev };
      delete newItems[id];
      return newItems;
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        {todoLists.length === 0 ? (
          <View style={styles.centerMessage}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptySubtitle}>
              Create your first list below to get started.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.globalProgressCard}>
              <Text style={styles.progressTitle}>Global Progress</Text>
              <ProgressBar items={todoListItems} />
            </View>

            <FlatList
              data={todoLists}
              renderItem={({ item }) => (
                <TodoListItem 
                  item={item} 
                  deleteList={deleteList} 
                  navigation={props.navigation} 
                />
              )}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          </>
        )}
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <View style={styles.inputWrapper}>
          <Input addNewTodo={addNewTodo} />
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA', 
  },
  contentContainer: {
    flex: 1, 
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  globalProgressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 25, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 10, 
  },
  centerMessage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -50,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#636E72',
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  bottomContainer: {
    justifyContent: 'flex-end',
    backgroundColor: '#F5F7FA',
  },
  inputWrapper: {
    height: 100,
  },
  errorText: {
    color: '#FF7675',
    textAlign: 'center',
    marginBottom: 5,
    fontSize: 14,
    fontWeight: '500',
  },
});