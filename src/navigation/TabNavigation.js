import React from 'react';
import { Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Screens
import HomeScreen from '../screens/HomeScreen';
import Search from '../screens/Search';
import Offers from '../screens/Offers';
import Cart from '../screens/Cart';

// Tab Images
import home from '../assets/tabs/home.png';
import homeA from '../assets/tabs/homeA.png';
import search from '../assets/tabs/search.png';
import searchA from '../assets/tabs/searchA.png';
import discount from '../assets/tabs/discount.png';
import discountA from '../assets/tabs/discountA.png';
import cart from '../assets/tabs/cart.png';
import cartA from '../assets/tabs/cartA.png';

const BottomTab = createBottomTabNavigator();

const TabNavigation = () => {
  const insets = useSafeAreaInsets();

  const iconStyle = {
    width: 26,
    height: 26,
    tintColor: '#fff', // ✅ FORCE WHITE
  };

  return (
    <BottomTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
    backgroundColor: '#7B1E3A',
          height: 70 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 7,
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#fff',
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 5,
          fontWeight: '500',
        },
      }}
    >
      <BottomTab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? homeA : home}
              style={iconStyle}
            />
          ),
        }}
      />

      <BottomTab.Screen
        name="Search"
        component={Search}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? searchA : search}
              style={iconStyle}
            />
          ),
        }}
      />

      <BottomTab.Screen
        name="Offers"
        component={Offers}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? discountA : discount}
              style={iconStyle}
            />
          ),
        }}
      />

      <BottomTab.Screen
        name="Cart"
        component={Cart}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? cartA : cart}
              style={iconStyle}
            />
          ),
        }}
      />
    </BottomTab.Navigator>
  );
};

export default TabNavigation;
