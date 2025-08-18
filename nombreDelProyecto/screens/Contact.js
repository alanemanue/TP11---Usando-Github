import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const Contact = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    Alert.alert('Mensaje enviado', message);
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contacto</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe tu mensaje..."
        value={message}
        onChangeText={setMessage}
        multiline
      />
      <Button title="Enviar" onPress={handleSubmit} />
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
    marginBottom: 15,
  },
  input: {
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    height: 100,
    marginBottom: 15,
    backgroundColor: '#ffffff',
  },
});

export default Contact;
