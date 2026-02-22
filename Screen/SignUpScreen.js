import React, { useContext,useState } from 'react';
import { StyleSheet, Text, View, Button,TextInput,TouchableOpacity } from 'react-native';

import { TokenContext, UsernameContext } from '../Context/Context';
import { signUp } from '../API/sign';

export default function SignUpScreen({ navigation }) {
    const [token, setToken] = useContext(TokenContext)
    const [username, setUsername] = useContext(UsernameContext)
    const [usernameText, setUsernameText] = useState('');
    const [passwordText, setPasswordText] = useState('');
    const [error, setError] = useState('');

    const onSubmit = () => {
        if(usernameText===''){
            setError("you must provide a valid username")
            return;
        }if(passwordText===''){
            setError("you must provide a valid password")
            return;
        }if(passwordText.length < 8){
            setError("you must provide a password of at least 8 characters")
            return;
        }
    setError(null);
    signUp(usernameText, passwordText)
      .then((t) => {
        setToken(t);
        setUsername(usernameText);
      })
      .catch((err) => {
        setError("something wrong happened, please try again later");
      });
  };
    return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        
        <Text style={styles.welcomeText}>Join us!</Text>
        
        <Text style={styles.title}>Sign Up</Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            onChangeText={setUsernameText}
            placeholder="Username"
            placeholderTextColor="#8e8e93"
            value={usernameText}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            onChangeText={setPasswordText}
            placeholder="Password"
            secureTextEntry={true}
            placeholderTextColor="#8e8e93"
            value={passwordText}
          />

          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity style={styles.button} onPress={onSubmit}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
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
  welcomeText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8e8e93', 
    marginBottom: 5,
    marginLeft: 10,
    textAlign: 'left',
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#1c1c1e',
    textAlign: 'left',
    marginBottom: 50,
    marginLeft: 10,
  },
  form: {
    width: '100%',
  },
  input: {
    height: 65,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 16,
    paddingHorizontal: 20,
    marginBottom: 25,
    fontSize: 18,
  },
  errorText: {
    color: '#D93025',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#007AFF',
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
});