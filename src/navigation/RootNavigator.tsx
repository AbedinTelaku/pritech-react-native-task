import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { TaskDetailsScreen } from '../screens/TaskDetailsScreen';
import { TaskListScreen } from '../screens/TaskListScreen';
import { colors } from '../theme';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Tasks"
      screenOptions={{
        contentStyle: {
          backgroundColor: colors.background,
        },
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTitleStyle: {
          color: colors.text,
          fontWeight: '700',
        },
      }}
    >
      <Stack.Screen
        component={TaskListScreen}
        name="Tasks"
        options={{
          title: 'PRITECH Tasks',
        }}
      />
      <Stack.Screen
        component={TaskDetailsScreen}
        name="TaskDetails"
        options={{
          title: 'Task details',
        }}
      />
    </Stack.Navigator>
  );
}
