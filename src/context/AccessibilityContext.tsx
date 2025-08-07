import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AccessibilitySettings {
  largeText: boolean;
  voicePrompts: boolean;
  highContrast: boolean;
  screenReader: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSettings: (newSettings: Partial<AccessibilitySettings>) => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

const defaultSettings: AccessibilitySettings = {
  largeText: false,
  voicePrompts: false,
  highContrast: false,
  screenReader: false,
};

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);

  useEffect(() => {
    loadAccessibilitySettings();
  }, []);

  const loadAccessibilitySettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('accessibilitySettings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsedSettings });
      }
    } catch (error) {
      console.error('Error loading accessibility settings:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<AccessibilitySettings>) => {
    try {
      const updatedSettings = { ...settings, ...newSettings };
      setSettings(updatedSettings);
      await AsyncStorage.setItem('accessibilitySettings', JSON.stringify(updatedSettings));
    } catch (error) {
      console.error('Error saving accessibility settings:', error);
    }
  };

  const speak = (text: string) => {
    if (settings.voicePrompts) {
      // Mock speech function - in a real app, this would use expo-speech
      console.log('Speaking:', text);
      // TODO: Implement actual speech functionality when expo-speech is fixed
    }
  };

  const stopSpeaking = () => {
    // Mock stop speaking function
    console.log('Stopping speech');
    // TODO: Implement actual stop speech functionality when expo-speech is fixed
  };

  return (
    <AccessibilityContext.Provider value={{ settings, updateSettings, speak, stopSpeaking }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}; 