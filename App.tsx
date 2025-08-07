import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import ScanScreen from './src/screens/ScanScreen';
import TemplatesScreen from './src/screens/TemplatesScreen';
import ChatScreen from './src/screens/ChatScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Import theme and context
import { theme } from './src/theme/theme';
import { LanguageProvider } from './src/context/LanguageContext';
import { AccessibilityProvider } from './src/context/AccessibilityContext';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <LanguageProvider>
          <AccessibilityProvider>
            <NavigationContainer>
              <StatusBar style="light" backgroundColor={theme.colors.primary} />
              <Tab.Navigator
                screenOptions={({ route }) => ({
                  tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === 'Home') {
                      iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Scan') {
                      iconName = focused ? 'camera' : 'camera-outline';
                    } else if (route.name === 'Templates') {
                      iconName = focused ? 'document-text' : 'document-text-outline';
                    } else if (route.name === 'Chat') {
                      iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    } else if (route.name === 'Settings') {
                      iconName = focused ? 'settings' : 'settings-outline';
                    } else {
                      iconName = 'help-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                  },
                  tabBarActiveTintColor: theme.colors.primary,
                  tabBarInactiveTintColor: 'gray',
                  headerStyle: {
                    backgroundColor: theme.colors.primary,
                  },
                  headerTintColor: '#fff',
                  headerTitleStyle: {
                    fontWeight: 'bold',
                  },
                })}
              >
                <Tab.Screen 
                  name="Home" 
                  component={HomeScreen} 
                  options={{ title: 'Formly AI' }}
                />
                <Tab.Screen 
                  name="Scan" 
                  component={ScanScreen} 
                  options={{ title: 'Scan & Explain' }}
                />
                <Tab.Screen 
                  name="Templates" 
                  component={TemplatesScreen} 
                  options={{ title: 'Form Templates' }}
                />
                <Tab.Screen 
                  name="Chat" 
                  component={ChatScreen} 
                  options={{ title: 'AI Assistant' }}
                />
                <Tab.Screen 
                  name="Settings" 
                  component={SettingsScreen} 
                  options={{ title: 'Settings' }}
                />
              </Tab.Navigator>
            </NavigationContainer>
          </AccessibilityProvider>
        </LanguageProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
