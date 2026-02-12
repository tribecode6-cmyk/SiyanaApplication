import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('OnboardingCarousel');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <Text style={styles.logoText}>SIYANA</Text>
      <Text style={styles.tagline}>Elegance for Every Woman</Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7B1E3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
 logoText: {
    fontSize: 36,
    fontFamily: 'Poppins-SemiBold',
    color: '#fff',
  },
  tagline: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#aaa',
  },
});
