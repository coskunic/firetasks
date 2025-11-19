import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { useLogin } from '../src/hooks/useAuth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useLogin();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    try {
      await login.mutateAsync({ email, password });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Giriş Hatası', error.message);
    }
  };

  return (
    <View className="flex-1 justify-center bg-gray-50 px-6">
      <View className="rounded-2xl bg-white p-8 shadow-lg">
        <Text className="mb-8 text-center text-3xl font-bold">FireTasks</Text>

        <Text className="mb-6 text-xl font-semibold">Login</Text>

        <View className="mb-4">
          <Text className="mb-2 text-sm text-gray-700">Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            className="rounded-lg border border-gray-300 px-4 py-3 text-base"
            placeholder=""
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View className="mb-6">
          <Text className="mb-2 text-sm text-gray-700">Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            className="rounded-lg border border-gray-300 px-4 py-3 text-base"
            placeholder=""
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          disabled={login.isPending}
          className="mb-6 rounded-lg bg-blue-600 py-4">
          <Text className="text-center text-base font-semibold text-white">
            {login.isPending ? 'Giriş yapılıyor...' : 'Login'}
          </Text>
        </TouchableOpacity>

        <View className="items-center">
          <Text className="mb-2 text-gray-600">Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/signup')}>
            <Text className="font-semibold text-blue-600">Go to Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
