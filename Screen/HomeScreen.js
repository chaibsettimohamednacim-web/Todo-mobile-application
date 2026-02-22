import React, { useContext } from 'react';
import { StyleSheet, Text, View, StatusBar, SafeAreaView } from 'react-native';
import { UsernameContext } from '../Context/Context';

export default function HomeScreen() {
  const [username] = useContext(UsernameContext);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          
          <View style={styles.header}>
            <Text style={styles.greeting}>Welcome</Text>
            <Text style={styles.greeting}>Back!</Text>
            <Text style={styles.username}>{username}</Text>
          </View>

        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA', 
  },
  safeArea: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center', 
    paddingHorizontal: 30,
  },
  header: {
    width: '100%', 
    alignItems: 'flex-start', 
    paddingLeft: 10, 
  },
  greeting: {
    fontSize: 28, 
    fontWeight: '600', 
    color: '#636E72',
    marginBottom: 5,
  },
  username: {
    fontSize: 48, 
    fontWeight: '900', 
    color: '#2D3436', 
    letterSpacing: 0.5,
  },
});
