import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Greeting from '../components/Greeting';
import Counter from '../components/Counter';

const Home = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Inicio</Text>
      <Greeting name="Usuario" />
      <Counter />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Home;
