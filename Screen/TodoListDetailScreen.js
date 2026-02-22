import React,{useContext} from 'react';

import {getTodos}  from '../API/todo' 
import TodoListDetails from '../components/TodoListDetails';
import { TokenContext, UsernameContext } from '../Context/Context';

export default function TodoListsDetailScreen ({navigation, route}) {
  let data = []
  const [token, setToken] = useContext(TokenContext)

  getTodos(route.params.id, token)
    .then( response=>{
      data = response
    }
  )
  return (
    <TodoListDetails navigation={navigation} route={route} datas={data}></TodoListDetails>
  )
}
