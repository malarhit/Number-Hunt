import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function HomeScreen({onStart}) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>NUMBER HUNT</Text>
      <Text style={styles.subtitle}>GRID RUSH</Text>

      <Text style={styles.description}>
        Find numbers from 1 to 100
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onStart}
      >
        <Text style={styles.buttonText}>
          START GAME
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Test Your Speed and Memory!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10152D',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#00E5FF'
  },
  subtitle: {
    fontSize: 25,
    color: 'white',
    marginTop: 10
  },
  description: {
    color: '#FFD740',
    fontSize: 18,
    marginTop: 40
  },
  button: {
    backgroundColor: '#00E5FF',
    padding: 18,
    borderRadius: 15,
    marginTop: 35,
    width: 220,
    alignItems: 'center'
  },
  buttonText: {
    color: '#10152D',
    fontSize: 20,
    fontWeight: 'bold'
  },
  footer: {
    color: 'white',
    marginTop: 40,
    fontSize: 15
  }
});