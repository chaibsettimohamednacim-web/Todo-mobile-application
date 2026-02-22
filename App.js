import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Navigation from './Navigation/Navigation';
import { TokenContext, UsernameContext,TodoListsContext,TodoListItemsContext } from './Context/Context';


export default function App () {
  const [token, setToken] = useState(null)
  const [username, setUsername] = useState(null)
  const [todoLists, setTodoLists] = useState(null)
  const [todoListItems, setTodoListItems] = useState(null)
  //console.log('token', token)
  return (
    <UsernameContext.Provider value={[username, setUsername]}>
      <TokenContext.Provider value={[token, setToken]}>
        <TodoListsContext.Provider value={[todoLists, setTodoLists]}>
          <TodoListItemsContext.Provider value={[todoListItems, setTodoListItems]}>
            <Navigation />
          </TodoListItemsContext.Provider>
        </TodoListsContext.Provider>
      </TokenContext.Provider>
    </UsernameContext.Provider>
  )
}
