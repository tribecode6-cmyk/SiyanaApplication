import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash from '../screens/Splash';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import OnboardingCarousel from '../screens/OnboardingCarousel';
import HomeScreen from '../screens/HomeScreen';
import TabNavigation from '../navigation/TabNavigation';
import DetailScreen from "../screens/DetailScreen";
import Search from "../screens/Search";
import ProfileScreen from "../screens/ProfileScreen";
import AppStatusBar from "../components/AppStatusBar";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import SareesScreen from '../screens/SareesScreen';
import SuitsScreen from '../screens/SuitsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="OnboardingCarousel" component={OnboardingCarousel} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="SareesScreen" component={SareesScreen} />
      <Stack.Screen name="SuitsScreen" component={SuitsScreen} />
      <Stack.Screen name="TabNavigation" component={TabNavigation} /> 
      <Stack.Screen name="Detail" component={DetailScreen} />
      <Stack.Screen name="Search" component={Search} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />

      
    </Stack.Navigator>
  );
}