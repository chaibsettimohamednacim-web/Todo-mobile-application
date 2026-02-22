import React, { useState, useContext } from "react";
import {
  TextInput,
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  Platform,
  Alert
} from "react-native";

import * as Print from 'expo-print';
import * as ImagePicker from 'expo-image-picker';

import { TokenContext, TodoListItemsContext } from "../Context/Context";
import { getTodos, updateTodo, deleteTodo, createTodo } from "../API/todo";
import TodoItem from "./TodoItem";

export default function TodoListDetails({ route }) {
  const listId = route.params.id;
  const listTitle = route.params.title || "Ma Liste";

  const [token] = useContext(TokenContext);
  const [todoListItems, setTodoListItems] = useContext(TodoListItemsContext);

  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");

  const [selectedImage, setSelectedImage] = useState(null);
  const [error, setError] = useState();

  const data = todoListItems?.[listId]?.todos ?? [];
  const nbrTasks = data.length;
  const nbrDone = data.filter((item) => item.done).length;

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const printList = async () => {

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${listTitle}</title>
          <style>
            body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #000; }
            h1 { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; font-size: 28px; }
            ul { list-style: none; padding: 0; }
            li { padding: 15px 5px; border-bottom: 1px solid #ccc; display: flex; align-items: flex-start; font-size: 20px; }
            .square { width: 24px; height: 24px; border: 2px solid #000; margin-right: 15px; background-color: #fff; flex-shrink: 0; margin-top: 5px;}
            .content-col { flex: 1; display: flex; flex-direction: column; }
            .text { margin-top: 2px; }
            .done { text-decoration: line-through; color: #aaa; }
            .todo-img { max-width: 150px; max-height: 150px; margin-top: 10px; border-radius: 8px; border: 1px solid #ddd; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <h1>${listTitle}</h1>
          <ul>
            ${data.map(item => {
      let text = item.content;
      let imgUri = null;
      const parsed = JSON.parse(item.content);
      if (parsed && typeof parsed === 'object') {
        text = parsed.text || "";
        imgUri = parsed.image;
      }


      return `
                <li>
                  <div class="square"></div>
                  <div class="content-col">
                      <span class="text">${text}</span>
                      ${imgUri ? `<img src="${imgUri}" class="todo-img" />` : ''}
                  </div>
                </li>
              `;
    }).join('')}
          </ul>
        </body>
      </html>
    `;

    if (Platform.OS === 'web') {
      const printWindow = window.open('', '', 'height=650,width=900');
      if (printWindow) {
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 250);
      }
    } else {
      await Print.printAsync({ html: htmlContent });
    }
  };

  const refreshList = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const todos = await getTodos(listId, token);
      setTodoListItems((prev) => ({ ...prev, [listId]: { ...prev[listId], todos } }));
    } finally {
      setIsLoading(false);
    }
  };

  const onDone = async (item, newDoneValue) => {
    await updateTodo(item.id, newDoneValue, token);
    refreshList();
  };

  const onDelete = async (item) => {
    await deleteTodo(item.id, token);
    refreshList();
  };

  const addNewTodo = async () => {
    if (newTodoText.trim() === ""){ setError("Please enter a valid Task name"); return;}
    setError("");
    const content = JSON.stringify({
      text: newTodoText,
      image: selectedImage
    });

    await createTodo(content, listId, token);

    setNewTodoText("");
    setSelectedImage(null);
    refreshList();
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case "ongoing": return data.filter((item) => !item.done);
      case "done": return data.filter((item) => item.done);
      default: return data;
    }
  };

  const checkAll = (value) => {
    data.forEach((item) => onDone(item, value));
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{listTitle}</Text>
            <Text style={styles.subtitle}>{nbrDone} / {nbrTasks} completed</Text>
          </View>
          <View style={styles.miniActions}>
            <TouchableOpacity onPress={() => checkAll(true)} style={styles.miniBtn}>
              <Text style={styles.miniBtnText}>Check All</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => checkAll(false)} style={styles.miniBtn}>
              <Text style={styles.miniBtnText}>Uncheck</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={printList} style={styles.miniBtn}>
              <Text style={styles.miniBtnText}>PDF</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.filtersContainer}>
          {["all", "ongoing", "done"].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterTab, filter === f && styles.activeFilterTab]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>
                {f === "all" ? "All" : f === "ongoing" ? "To Do" : "Done"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {isLoading ? (
          <ActivityIndicator size="large" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={getFilteredTodos()}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TodoItem item={item} onDone={onDone} onDelete={onDelete} />
            )}
            contentContainerStyle={{ paddingBottom: 100 }}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                {filter === "all" ? "No tasks." : "No tasks for this filter."}
              </Text>
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <View style={styles.inputWrapper}>

        <Text style={styles.errorText}>{error}</Text>
        {selectedImage && (
          <View style={styles.imagePreviewContainer}>
            <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
            <TouchableOpacity onPress={() => setSelectedImage(null)} style={styles.closeButton}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>X</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.row}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              onChangeText={setNewTodoText}
              value={newTodoText}
              placeholder="Add a new task..."
              placeholderTextColor="#999"
              onSubmitEditing={addNewTodo}
            />

            <TouchableOpacity onPress={pickImage}>
              <Image style={styles.galeryIcon} source={require('../assets/galery.png')} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.addButton} onPress={addNewTodo}>
            <Text style={styles.plusIcon}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ 
    flex: 1,
    backgroundColor: '#f0f2f5'
  },
  contentContainer:{
    flex: 1, 
    paddingHorizontal: 20
  },
  header:{
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 20, 
    marginBottom: 20 
  },
  title:{ 
    fontSize: 24, 
    fontWeight: '800', 
    color: '#1c1c1e', 
  },
  subtitle:{ 
    fontSize: 14, 
    color: '#8e8e93', 
    marginTop: 4, 
    fontWeight: '600' 
  },
  miniActions:{ 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  miniBtn:{ 
    marginLeft: 12 
  },
  miniBtnText:{ 
    color: '#007AFF', 
    fontSize: 14, 
    fontWeight: '600' 
  },
  filtersContainer:{ 
    flexDirection: 'row', 
    marginBottom: 20, 
    backgroundColor: '#e3e3e8', 
    borderRadius: 10, 
    padding: 4 
  },
  filterTab:{ 
    flex: 1, 
    paddingVertical: 8, 
    alignItems: 'center', 
    borderRadius: 8 
  },
  activeFilterTab:{ 
    backgroundColor: '#ffffff', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 2, 
    elevation: 2 },
  filterText: { 
    fontWeight: '600', 
    color: '#8e8e93', 
    fontSize: 14 
  },
  activeFilterText:{ 
    color: '#1c1c1e' 
  },
  inputWrapper: { 
    paddingHorizontal: 20, 
    paddingTop: 10, 
    paddingBottom: 20, 
    backgroundColor: '#f0f2f5' 
  },
  row: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1, 
    backgroundColor: '#fff', 
    borderRadius: 25, 
    height: 50, 
    paddingHorizontal: 15, 
    marginRight: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 5 
  },
  input: { 
    flex: 1, 
    height: 50, 
    fontSize: 16, 
    color: '#333', 
    paddingLeft: 10 
  },
  galeryIcon: { 
    width: 24, 
    height: 24, 
    resizeMode: 'contain', 
    marginRight: 2 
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
    elevation: 5 
  },
  plusIcon: { 
    fontSize: 30, 
    color: '#fff', 
    marginTop: -2 
  },
  emptyText: { 
    textAlign: 'center', 
    color: '#999', 
    marginTop: 40, 
    fontStyle: 'italic', 
    fontSize: 16 
  },
  imagePreviewContainer: { 
    marginBottom: 10, 
    alignSelf: 'flex-start', 
    position: 'relative' 
  },
  imagePreview: { 
    width: 80, 
    height: 80, 
    borderRadius: 10, 
    borderWidth: 2, 
    borderColor: '#007AFF' 
  },
  closeButton: { 
    position: 'absolute', 
    top: -5, 
    right: -5, 
    backgroundColor: 'red', 
    borderRadius: 10, 
    width: 20, 
    height: 20, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  errorText: {
    color: '#FF7675',
    textAlign: 'center',
    marginBottom: 5,
    fontSize: 14,
    fontWeight: '500',
  }
});