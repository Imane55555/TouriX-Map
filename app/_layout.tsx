import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import TokenProvider from '~/providers/TokenProvider';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AuthProvider from '~/providers/AuthProvider';
import JourneyProvider from '~/providers/JourneyProvider';


export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <TokenProvider>
          <JourneyProvider>
          <Stack screenOptions={{headerShown:false}}/>
          <StatusBar barStyle="dark-content" />
          </JourneyProvider>
        </TokenProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );

}
