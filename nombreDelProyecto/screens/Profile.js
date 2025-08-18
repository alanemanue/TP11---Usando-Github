import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProfileCard from '../components/ProfileCard';

const Profile = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil del Usuario</Text>
      <ProfileCard name="María Pérez" email="maria@example.com" />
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

export default Profile;
