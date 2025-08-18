import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const Greeting = ({ name }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>¡Hola, {name}!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    padding: 10,
    backgroundColor: '#d1e7dd',
    borderRadius: 8,
  },
  text: {
    fontSize: 18,
    color: '#0f5132',
  },
});

export default Greeting;
