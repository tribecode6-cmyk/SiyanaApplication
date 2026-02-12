import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  StatusBar, 
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Profile</Text>
        <View style={{ width: 36 }} /> 
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profilePicContainer}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
            style={styles.profilePic}
          />
        </View>

        {/* User Info */}
        <View style={styles.userInfoContainer}>
          <Text style={styles.name}>Jane Doe</Text>
          <Text style={styles.email}>jane.doe@example.com</Text>
          <Text style={styles.phone}>+91 9876543210</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.logoutButton]}>
            <Text style={[styles.buttonText, { color: '#7B1E3A' }]}>Log Out</Text>
          </TouchableOpacity>
        </View>

        {/* Additional Info / Settings */}
        <View style={styles.extraInfo}>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Change Password</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Privacy Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Help & Support</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F6E7EB',
  },
  backText: {
    fontSize: 24,
    color: '#7B1E3A',
  },
  topTitle: {
    fontSize: 20,
    color: '#7B1E3A',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  container: {
    paddingBottom: 30,
    alignItems: 'center',
  },
  profilePicContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#7B1E3A',
  },
  userInfoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  name: {
    fontSize: 22,
    fontFamily: 'Poppins-Regular',
    color: '#7B1E3A',
  },
  email: {
    fontSize: 16,
    color: '#555',
    marginTop: 5,
        fontFamily: 'Poppins-Regular',

  },
  phone: {
    fontSize: 16,
    color: '#555',
    marginTop: 2,
        fontFamily: 'Poppins-Regular',

  },
  actionsContainer: {
    marginTop: 30,
    width: width - 32,
  },
  button: {
    backgroundColor: '#7B1E3A',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#F6E7EB',
    borderWidth: 1,
    borderColor: '#7B1E3A',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  extraInfo: {
    marginTop: 20,
    width: width - 32,
  },
  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F6E7EB',
  },
  optionText: {
    fontSize: 16,
    color: '#7B1E3A',
        fontFamily: 'Poppins-Regular',

  },
});
