
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

const VerifyOtpScreen = ({navigation}) => {
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    if (otp.length !== 6) {
      console.log('Enter valid 6 digit OTP');
      return;
    }

    // API verification will come here
    navigation.navigate('ResetPassword');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#F5F7FB" barStyle="dark-content" />

      <View style={styles.content}>
        <Text style={styles.icon}>🔐</Text>

        <Text style={styles.title}>Verify OTP</Text>

        <Text style={styles.subtitle}>
          Enter the 6-digit verification code sent to your email address.
        </Text>

        <Text style={styles.label}>Verification Code</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter 6-digit OTP"
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleVerify}>
          <Text style={styles.buttonText} onPress={() => navigation.navigate('Reset Password')}>Verify OTP</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.resend}>Resend OTP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VerifyOtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 24,
  },
  back: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  icon: {
    fontSize: 55,
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 35,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  input: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 20,
    letterSpacing: 8,
    textAlign: 'center',
    color: '#172554',
  },
  button: {
    height: 52,
    backgroundColor: '#2563EB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resend: {
    color: '#2563EB',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 25,
  },
});
