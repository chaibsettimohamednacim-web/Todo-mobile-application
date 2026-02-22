import { signIn, signUp } from "./sign.js"


import todoData from '../Helpers/todoData';
import { createTodoList, getTodoLists, deleteTodoList } from "./todoList.js";
import { createTodo, getTodos, deleteTodo, updateTodo } from "./todo.js";

async function run() {/*
    let token=""
    const username = "aris2"
    await signIn(username, "root")
        .then(t => { token = t;
         })
        .catch(console.error)

    console.log("token", token)

    const title = "nouvelle liste pour toto";
    let todoListId = '';
    await createTodoList(username, title, token)
        .then(todoList => { todoListId = todoList.id })
        .catch(console.error)


    let content = todoData;
    let todoId = '';
    for (const todo of todoData) {
        const { content, done } = todo;
        const createdTodo = await createTodo(content, todoListId, token);
    }

    console.log("todoId", todoId)*/

}

run()