import React, { useEffect, useState, useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TokenContext } from "../Context/Context";

export function ProgressBar({ items }) {
  const [token] = useContext(TokenContext);
  const [loading, setLoading] = useState(true);
  
  const [nbrDone, setNbrDone] = useState(0);
  const [nbrTasks, setNbrTasks] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (items) {
      countProgress();
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [items, token]);

  const countProgress = () => {
    if (!items || Object.keys(items).length === 0) {
      setNbrDone(0);
      setNbrTasks(0);
      setProgress(0);
      return;
    }

    let totalTasks = 0;
    let totalDone = 0;

    Object.values(items).forEach(({ todos }) => {
      totalTasks += todos.length;
      totalDone += todos.filter(t => t.done).length;
    });

    setNbrDone(totalDone);
    setNbrTasks(totalTasks);
    setProgress(totalTasks === 0 ? 0 : (totalDone / totalTasks) * 100);
  };

  if (loading) return null; 

  if (!items || Object.keys(items).length === 0 || nbrTasks === 0) {
    return (
        <View style={styles.container}>
            <View style={styles.progressBarBackground}>
                <View style={[styles.progressBarFill, { width: '0%' }]} />
            </View>
            <Text style={styles.counterText}>0/0</Text>
        </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
      </View>
      <Text style={styles.counterText}>
        {nbrDone}/{nbrTasks}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',      
    alignItems: 'center',      
    width: '100%',
    marginTop: 5,              
  },
  progressBarBackground: {
    flex: 1,                   
    height: 8,                 
    backgroundColor: '#E1E5EB', 
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 10,           
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6C5CE7', 
    borderRadius: 4,
  },
  counterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#636E72',         
    minWidth: 25,              
    textAlign: 'right',
  },
});