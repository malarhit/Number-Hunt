import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔢</Text>
      <Text style={styles.title}>NUMBER HUNT</Text>
      <Text style={styles.subtitle}>GRID RUSH</Text>
      <Text style={styles.loading}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10152D',
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: {
    fontSize: 65,
    marginBottom: 20
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00E5FF'
  },
  subtitle: {
    fontSize: 22,
    color: 'white',
    marginTop: 10
  },
  loading: {
    color: '#FFD740',
    marginTop: 40,
    fontSize: 16
  }
});