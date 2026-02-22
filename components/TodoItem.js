import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, Switch, Image, TouchableOpacity } from 'react-native';

export default function TodoItem(props) {
    const [isDone, setIsDone] = useState(props.item.done);

    let contentText = props.item.content;
    let contentImage = null;

    const parsed = JSON.parse(props.item.content);
    
    if (parsed && typeof parsed === 'object') {
        contentText = parsed.text || ""; 
        contentImage = parsed.image;     
    }


    useEffect(() => {
        setIsDone(props.item.done);
    }, [props.item.done]);
    
    return (
        <View style={styles.container}>
            <View style={styles.leftContent}>
                <Switch
                    style={styles.switch}
                    trackColor={{ false: '#e0e0e0', true: '#4CD964' }} 
                    thumbColor={'#ffffff'}
                    onValueChange={() => props.onDone(props.item, !isDone)}
                    value={isDone}
                />
                
                <View style={styles.textContent}>
                    <Text 
                        style={[
                            styles.text, 
                            isDone && styles.textDone
                        ]}
                    >
                        {contentText}
                    </Text>
                    {contentImage && (
                        <Image 
                            source={{ uri: contentImage }} 
                            style={[
                                styles.todoImage,
                                isDone && { opacity: 0.5 } 
                            ]} 
                        />
                    )}
                </View>
            </View>

            <TouchableOpacity onPress={() => props.onDelete(props.item)} style={styles.deleteButton}>
                <Image
                    source={require('../assets/trash-can-outline.png')}
                    style={styles.trashIcon}
                />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center', 
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 12,
        marginBottom: 10,
        
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        flex: 1, 
        marginRight: 10,
    },
    switch: {
        marginRight: 10,
        marginTop: 0,
    },
    textContent: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    text: {
        fontSize: 16,
        color: '#333',
        minHeight: 24, 
        textAlignVertical: 'center',
    },
    textDone: {
        textDecorationLine: 'line-through',
        color: '#aaa',
    },
    todoImage: {
        width: 120,
        height: 120,
        borderRadius: 8,
        marginTop: 8,
        backgroundColor: '#f0f0f0', 
        borderWidth: 1,
        borderColor: '#eee'
    },
    deleteButton: {
        padding: 5,
    },
    trashIcon: {
        height: 20,
        width: 20,
        tintColor: '#FF3B30', 
    }
});