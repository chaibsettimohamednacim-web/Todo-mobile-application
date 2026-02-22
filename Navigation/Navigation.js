import React, { useContext, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import {
  TokenContext,
  UsernameContext,
  TodoListsContext,
  TodoListItemsContext
} from '../Context/Context';

import HomeScreen from '../Screen/HomeScreen';
import SignOutScreen from '../Screen/SignOutScreen';
import SignUpScreen from '../Screen/SignUpScreen';
import SignInScreen from '../Screen/SignInScreen';
import TodoListsScreen from '../Screen/TodoListsScreen';
import TodoListDetailsScreen from '../Screen/TodoListDetailScreen';

import { getTodoLists } from '../API/todoList';
import { getTodos } from '../API/todo';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function NavigationTodo() {
  return (
    <Stack.Navigator initialRouteName="List">
      <Stack.Screen name="List" component={TodoListsScreen} />
      <Stack.Screen name="Details" component={TodoListDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function Navigation() {
  const [token] = useContext(TokenContext);
  const [username] = useContext(UsernameContext);

  const [, setTodoLists] = useContext(TodoListsContext);
  const [, setTodoListItems] = useContext(TodoListItemsContext);

  useEffect(() => {
    if (!token || !username) {setTodoLists(null);setTodoListItems(null);return;};

    const loadData = async () => {
      const lists = await getTodoLists(username, token);
      setTodoLists(lists);

      const items = {};
      await Promise.all(
        lists.map(async (list) => {
          const todos = await getTodos(list.id, token);
          items[list.id] = {
            title: list.title,
            todos,
          };
        })
      );
      setTodoListItems(items);
      
    };

    loadData();
  }, [token]);

  return (
    <NavigationContainer>
      {token == null ? (
        <Tab.Navigator>
          <Tab.Screen name="SignIn" component={SignInScreen} />
          <Tab.Screen name="SignUp" component={SignUpScreen} />
        </Tab.Navigator>
      ) : (
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="TodoLists" component={NavigationTodo} />
          <Tab.Screen name="SignOut" component={SignOutScreen} />
        </Tab.Navigator>
      )}
    </NavigationContainer>
  );
}
