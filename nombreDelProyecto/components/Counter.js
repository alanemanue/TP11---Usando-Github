import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.countText}>Contador: {count}</Text>
      <View style={styles.buttons}>
        <Button title="Sumar" onPress={() => setCount(count + 1)} />
        <Button title="Restar" onPress={() => setCount(count - 1)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    padding: 10,
    backgroundColor: '#fff3cd',
    borderRadius: 8,
  },
  countText: {
    fontSize: 18,
    marginBottom: 10,
    color: '#664d03',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default Counter;
