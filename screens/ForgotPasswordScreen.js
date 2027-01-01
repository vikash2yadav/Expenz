
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

const ForgotPasswordScreen = ({navigation}) => {
  const [email, setEmail] = useState('');

  const handleReset = () => {
    if (!email.trim()) {
      console.log('Please enter your email');
      return;
    }

    console.log('Reset password for:', email);
    // Connect forgot password API here
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#F5F7FB" barStyle="dark-content" />

      <View style={styles.content}>
        <Text style={styles.icon}>🔐</Text>

        <Text style={styles.title}>Forgot Password?</Text>

        <Text style={styles.subtitle}>
          Enter your registered email address.
          We'll help you reset your password.
        </Text>

        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleReset}>
          <Text onPress={() => navigation.navigate('Verify Otp')} style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Back to{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.reset({
      index: 0,
      routes: [{name: 'Login'}],
    })}>
              <Text style={styles.registerLink}>Login</Text>
            </TouchableOpacity>
          </View>
      </View>
    </View>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 24,
  },
  back: {
    fontSize: 16,
    color: '#2563EB',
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
    fontSize: 14,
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
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 15,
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
  loginText: {
    color: '#2563EB',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 25,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    flexWrap: 'wrap',
  },
  registerText: {
    fontSize: 13,
    color: '#64748B',
  },
  registerLink: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '700',
  },
});
