import {React} from "react";
import {TouchableOpacity } from 'react-native';

import TodoList from './TodoList';

export default function TodoListItem (props) {
  
  return (
    <TouchableOpacity onPress={() => props.navigation.navigate('Details', {id: props.item.id,title: props.item.title})}>
      <TodoList
        id={props.item.id}
        title={props.item.title}
        delete={() => props.deleteList(props.item.id)}
      />
    </TouchableOpacity>
  )
}