// utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'ONBOARDING_DONE';

// Save that onboarding is completed
export const setOnboardingDone = async () => {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  } catch (error) {
    console.log('Error saving onboarding status:', error);
  }
};

// Check if onboarding is done
export const isOnboardingDone = async () => {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_KEY);
    return value === 'true';
  } catch (error) {
    console.log('Error reading onboarding status:', error);
    return false;
  }
};
