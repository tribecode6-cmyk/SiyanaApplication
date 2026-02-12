import React from 'react';
import { View, Button } from 'react-native';

const First = ({ navigation }) => {
  return (
    <View>
      <Button title="Login" onPress={() => navigation.navigate('Login')} />
      <Button title="Signup" onPress={() => navigation.navigate('Signup')} />
    </View>
  );
};

export default First;
