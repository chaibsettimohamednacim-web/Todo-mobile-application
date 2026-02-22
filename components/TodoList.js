import React, { useContext, useState } from "react";
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    Image 
} from 'react-native';

import { ProgressBar } from "./ProgressBar";
import { TodoListItemsContext } from "../Context/Context";
import DeleteModal from "./DeleteModal"; 

export default function TodoList(props) {
    const [todoListItems] = useContext(TodoListItemsContext);
    const [modalVisible, setModalVisible] = useState(false);

    const handleDeletePress = () => {
        setModalVisible(true);
    };

    const onConfirmDelete = () => {
        props.delete();
        setModalVisible(false);
    };

    return (
        <View style={styles.card}>
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>
                    {props.title}
                </Text>
                
                <TouchableOpacity onPress={handleDeletePress} style={styles.deleteButton}>
                    <Image 
                        source={require('../assets/trash-can-outline.png')} 
                        style={styles.trashIcon}
                    />
                </TouchableOpacity>
            </View>

            <ProgressBar items={ {[props.id]: todoListItems[props.id] }} />

            <DeleteModal 
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onDelete={onConfirmDelete}
                title="Delete List?"
                message={`Are you sure you want to delete "${props.title}"? This action cannot be undone.`}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginVertical: 8,
        marginHorizontal: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333333',
        flex: 1,
        marginRight: 10,
    },
    deleteButton: {
        padding: 5,
    },
    trashIcon: {
        width: 24,
        height: 24,
        tintColor: '#FF3B30',
    }
});