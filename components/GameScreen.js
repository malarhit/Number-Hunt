import React, {useState, useEffect} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function GameScreen({onBack}) {

  const [numbers, setNumbers] = useState([]);
  const [nextNumber, setNextNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(60);
  const [message, setMessage] = useState('Find number 1');

  const shuffle = () => {

    let arr = Array.from(
      {length: 100},
      (_, i) => i + 1
    );

    for (let i = arr.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));

      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    setNumbers(arr);
  };

  const restartGame = () => {
    shuffle();
    setNextNumber(1);
    setScore(0);
    setTime(60);
    setMessage('Find number 1');
  };

  useEffect(() => {
    restartGame();
  }, []);

  useEffect(() => {

    if (time <= 0 || nextNumber > 100) return;

    const timer = setTimeout(() => {
      setTime(t => t - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [time, nextNumber]);

  const handlePress = (num) => {

    if (time <= 0 || nextNumber > 100) return;

    if (num === nextNumber) {

      setScore(s => s + 10);
      setNextNumber(n => n + 1);

      if (num === 100) {
        setMessage('Congratulations! You Won!');
      } else {
        setMessage('Correct! Find ' + (num + 1));
      }

    } else {
      setMessage('Wrong number! Try again.');
    }
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>NUMBER HUNT</Text>

      <View style={styles.info}>
        <Text style={styles.infoText}>
          Score: {score}
        </Text>

        <Text style={styles.infoText}>
          Time: {time}s
        </Text>
      </View>

      <Text style={styles.target}>
        Find: {nextNumber <= 100 ? nextNumber : 'Done'}
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.grid}
      >

        {numbers.map((num) => (

          <TouchableOpacity
            key={num}
            style={[
              styles.cell,
              num < nextNumber && styles.completed
            ]}
            onPress={() => handlePress(num)}
            disabled={
              num < nextNumber ||
              time <= 0 ||
              nextNumber > 100
            }
          >

            <Text style={styles.number}>
              {num}
            </Text>

          </TouchableOpacity>

        ))}

      </ScrollView>

      {time === 0 && nextNumber <= 100 && (
        <Text style={styles.result}>
          TIME UP! Score: {score}
        </Text>
      )}

      {nextNumber > 100 && (
        <Text style={styles.result}>
          YOU WON!
        </Text>
      )}

      <View style={styles.buttons}>

        <TouchableOpacity
          style={styles.button}
          onPress={restartGame}
        >
          <Text style={styles.buttonText}>
            RESTART
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.buttonText}>
            HOME
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#10152D',
    padding: 8,
    alignItems: 'center'
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#00E5FF',
    marginTop: 10
  },

  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '95%',
    marginTop: 15
  },

  infoText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold'
  },

  target: {
    color: '#FFD740',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10
  },

  message: {
    color: 'white',
    marginVertical: 8,
    fontSize: 14
  },

  scroll: {
    width: '100%',
    flex: 1
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },

  cell: {
    width: '9.4%',
    aspectRatio: 1,
    backgroundColor: '#26365F',
    margin: '0.3%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4
  },

  completed: {
    backgroundColor: '#159B76'
  },

  number: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },

  result: {
    color: '#FFD740',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 50,
    margin: 8
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
    gap: 15
  },

  button: {
    backgroundColor: '#00E5FF',
    padding: 12,
    borderRadius: 10
  },

  backButton: {
    backgroundColor: '#FFB300',
    padding: 12,
    borderRadius: 10
  },

  buttonText: {
    color: '#10152D',
    fontWeight: 'bold'
  }

});