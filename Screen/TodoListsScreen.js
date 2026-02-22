import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { TodoListsContext } from '../Context/Context';
import TodoLists from '../components/TodoLists';

export default function TodoListsScreen({ navigation }) {
  const [todoLists] = useContext(TodoListsContext);
  

  if (todoLists === null) {
    return <View><Text>Loading...</Text></View>;
  }

  return (
    <TodoLists navigation={navigation} />
  );
}
