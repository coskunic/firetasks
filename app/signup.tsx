import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { useSignup } from '../src/hooks/useAuth';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signup = useSignup();

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Hata', 'Şifre en az 6 karakter olmalıdır');
      return;
    }

    try {
      await signup.mutateAsync({ email, password });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Kayıt Hatası', error.message);
    }
  };

  return (
    <View className="flex-1 justify-center bg-gray-50 px-6">
      <View className="rounded-2xl bg-white p-8 shadow-lg">
        <Text className="mb-8 text-center text-3xl font-bold">FireTasks</Text>

        <Text className="mb-6 text-xl font-semibold">Signup</Text>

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
          onPress={handleSignup}
          disabled={signup.isPending}
          className="mb-6 rounded-lg bg-blue-600 py-4">
          <Text className="text-center text-base font-semibold text-white">
            {signup.isPending ? 'Kayıt yapılıyor...' : 'Sign Up'}
          </Text>
        </TouchableOpacity>

        <View className="items-center">
          <Text className="mb-2 text-gray-600">Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/login')}>
            <Text className="font-semibold text-blue-600">Go to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
