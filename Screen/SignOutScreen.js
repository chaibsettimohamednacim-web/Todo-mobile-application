import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

import { TokenContext, UsernameContext } from '../Context/Context';
import { deleteUser } from '../API/sign';
import DeleteModal from '../components/DeleteModal'; 

export default function SignOutScreen ({ navigation, route }) {
    const [token, setToken] = useContext(TokenContext);
    const [username] = useContext(UsernameContext);
    
    const [modalVisible, setModalVisible] = useState(false);

    const onConfirmDelete = () => {
      deleteUser(username, token);
      setToken(null);
      setModalVisible(false);
    };

    return (
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          
          <Text style={styles.title}>Sign Out</Text>
          <Text style={styles.subtitle}>We hope to see you again soon!</Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.button} 
              onPress={() => setToken(null)}
            >
              <Text style={styles.buttonText}>Sign Me Out</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.deleteButton} 
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.deleteButtonText}>Delete Account</Text>
            </TouchableOpacity>
          </View>

          <DeleteModal 
              visible={modalVisible}
              onCancel={() => setModalVisible(false)}
              onDelete={onConfirmDelete}
              title="Delete Account?"
              message={`Warning: You are about to permanently delete your account "${username}". All your data will be lost.`}
          />

        </View>
      </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#1c1c1e',
    textAlign: 'left',
    marginBottom: 10,
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#8e8e93',
    textAlign: 'left',
    marginLeft: 10,
    marginBottom: 50,
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    backgroundColor: '#FF3B30', 
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  deleteButton: {
    marginTop: 25,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#FF3B30', 
    fontSize: 16,
    fontWeight: '600',
  },
});