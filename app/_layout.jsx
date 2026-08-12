import { Stack } from 'expo-router';
import { COLORS } from '../src/constants/colors';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Report Community Issues',
          headerStyle: { backgroundColor: '#3f527b' },  
          headerTintColor: '#ffffff',                   
        }} 
      />
      <Stack.Screen 
        name="add-issue" 
        options={{ 
          title: 'Report an Issue',
          headerStyle: { backgroundColor: '#3f527b' },
          headerTintColor: '#FFFFFF',
        }} 
      />
      <Stack.Screen 
        name="issue/[id]" 
        options={{ 
          title: 'Issue Details',
          headerStyle: { backgroundColor: '#3f527b' },
          headerTintColor: COLORS.white,
        }} 
      />
      <Stack.Screen 
        name="issue/edit/[id]" 
        options={{ 
          title: 'Edit Issue',
          headerStyle: { backgroundColor: '#3f527b' },
          headerTintColor: '#FFFFFF',
        }} 
      />
    </Stack>
  );
}