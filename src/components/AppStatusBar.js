// components/AppStatusBar.js
import React from 'react';
import { StatusBar, Platform } from 'react-native';

const AppStatusBar = ({ backgroundColor = '#fff', barStyle = 'dark-content' }) => {
  return (
    <>
      {Platform.OS === 'android' && <StatusBar backgroundColor={backgroundColor} />}
      <StatusBar barStyle={barStyle} />
    </>
  );
};

export default AppStatusBar;
