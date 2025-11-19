import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth, useLogout } from '../../src/hooks/useAuth';
import { useTasks, useAddTask, useDeleteTask, useUpdateTask } from '../../src/hooks/useTasks';
import { Task } from '../../src/types/task';

export default function TasksScreen() {
  const { user } = useAuth();
  const logout = useLogout();
  const { tasks, loading } = useTasks(user?.uid);
  const addTask = useAddTask();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask();

  const [taskTitle, setTaskTitle] = useState('');

  const handleAddTask = async () => {
    if (!taskTitle.trim() || !user) return;

    try {
      await addTask.mutateAsync({ userId: user.uid, title: taskTitle });
      setTaskTitle('');
    } catch (error) {
      Alert.alert('Hata', 'Görev eklenemedi');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!user) return;

    try {
      await deleteTask.mutateAsync({ userId: user.uid, taskId });
    } catch (error) {
      Alert.alert('Hata', 'Görev silinemedi');
    }
  };

  const handleToggleTask = async (task: Task) => {
    if (!user) return;

    try {
      await updateTask.mutateAsync({
        userId: user.uid,
        taskId: task.id,
        data: { completed: !task.completed },
      });
    } catch (error) {
      Alert.alert('Hata', 'Görev güncellenemedi');
    }
  };

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      router.replace('/login');
    } catch (error) {
      Alert.alert('Hata', 'Çıkış yapılamadı');
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator size="large" color="#2563eb" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top', 'bottom']}>
      <View className="flex-1 px-6">
        <View className="mb-6 pt-4">
          <Text className="mb-2 text-3xl font-bold">FireTasks</Text>
          <Text className="text-xl font-semibold text-gray-700">Tasks</Text>
        </View>

        <View className="mb-6 flex-row">
          <TextInput
            value={taskTitle}
            onChangeText={setTaskTitle}
            className="mr-3 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3"
            placeholder="Enter task title..."
          />
          <TouchableOpacity
            onPress={handleAddTask}
            disabled={addTask.isPending || !taskTitle.trim()}
            className="justify-center rounded-lg bg-blue-600 px-6 py-3">
            <Text className="font-semibold text-white">Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 16 }}
          renderItem={({ item }) => (
            <View className="mb-3 flex-row items-center rounded-lg bg-white p-4 shadow-sm">
              <TouchableOpacity onPress={() => handleToggleTask(item)} className="mr-4">
                <View
                  className={`h-6 w-6 rounded-full border-2 ${item.completed ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}
                />
              </TouchableOpacity>

              <Text
                className={`flex-1 text-base ${item.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                {item.title}
              </Text>

              <TouchableOpacity onPress={() => handleDeleteTask(item.id)} className="ml-3">
                <Text className="text-xl font-bold text-red-600">✕</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text className="mt-8 text-center text-gray-500">Henüz görev eklenmemiş</Text>
          }
        />

        <View className="pb-4">
          <TouchableOpacity
            onPress={handleLogout}
            disabled={logout.isPending}
            className="rounded-lg bg-blue-600 py-4">
            <Text className="text-center text-base font-semibold text-white">
              {logout.isPending ? 'Çıkış yapılıyor...' : 'Logout'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
