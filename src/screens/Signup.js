import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function Signup({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [location, setLocation] = useState('');

  const handleSignup = () => {
    if (!name || !email || !phone || !location) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    // Replace with your actual signup logic
    Alert.alert('Success', 'Registration completed!');
    navigation.navigate('Login'); // Navigate to login after signup
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Full Name"
        style={styles.input}
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Phone Number"
        style={styles.input}
        placeholderTextColor="#999"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TextInput
        placeholder="Alternative Number (optional)"
        style={styles.input}
        placeholderTextColor="#999"
        value={altPhone}
        onChangeText={setAltPhone}
        keyboardType="phone-pad"
      />

      <TextInput
        placeholder="Location"
        style={styles.input}
        placeholderTextColor="#999"
        value={location}
        onChangeText={setLocation}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.button}
        onPress={handleSignup}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <Text
        style={styles.loginText}
        onPress={() => navigation.navigate('Login')}
      >
        Already have an account? Login
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontFamily: 'Poppins-Regular',
    borderColor: '#ccc',
  },
  button: {
    backgroundColor: '#7B1E3A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
  },
  loginText: {
    marginTop: 12,
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
    color: '#4F46E5',
  },
});
