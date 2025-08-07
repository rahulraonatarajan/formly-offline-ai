import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  Text,
  List,
  Switch,
  useTheme,
  Divider,
  Card,
  Button,
  Avatar,
  Surface,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { LinearGradient } from 'expo-linear-gradient';
import * as Sharing from 'expo-sharing';

const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { settings, updateSettings, speak } = useAccessibility();
  
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'tl', name: 'Tagalog', flag: '🇵🇭' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  ];

  const handleLanguageChange = async (langCode: string) => {
    await setLanguage(langCode as any);
    setShowLanguageModal(false);
    speak(`Language changed to ${languages.find(l => l.code === langCode)?.name}`);
  };

  const handleAccessibilityToggle = (setting: keyof typeof settings) => {
    updateSettings({ [setting]: !settings[setting] });
    speak(`${setting.replace(/([A-Z])/g, ' $1').toLowerCase()} ${!settings[setting] ? 'enabled' : 'disabled'}`);
  };

  const handleShareApp = async () => {
    try {
      const message = `Check out Formly AI - Your AI-powered form assistant! Download it from the App Store.`;
      await Sharing.shareAsync(message);
    } catch (error) {
      console.error('Error sharing app:', error);
    }
  };

  const handleExportData = () => {
    Alert.alert(
      'Export Data',
      'This will export all your form data and settings. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => console.log('Exporting data...') },
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your forms and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: () => console.log('Clearing data...') 
        },
      ]
    );
  };

  const currentLanguage = languages.find(l => l.code === language);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Avatar.Icon
            size={60}
            icon="settings"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          />
          <View style={styles.headerText}>
            <Text
              variant={settings.largeText ? 'headlineMedium' : 'headlineLarge'}
              style={[styles.headerTitle, { color: 'white' }]}
            >
              {t('settings_title')}
            </Text>
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={[styles.headerSubtitle, { color: 'rgba(255,255,255,0.9)' }]}
            >
              Customize your experience
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Language Settings */}
        <Card style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.sectionTitle, { color: theme.colors.onSurface }]}
            >
              {t('language')}
            </Text>
            <TouchableOpacity
              style={styles.languageSelector}
              onPress={() => setShowLanguageModal(true)}
            >
              <View style={styles.languageInfo}>
                <Text style={styles.languageFlag}>{currentLanguage?.flag}</Text>
                <View style={styles.languageDetails}>
                  <Text
                    variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                    style={{ color: theme.colors.onSurface }}
                  >
                    {currentLanguage?.name}
                  </Text>
                  <Text
                    variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                    style={{ color: theme.colors.onSurfaceVariant }}
                  >
                    Current language
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.onSurfaceVariant} />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Accessibility Settings */}
        <Card style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.sectionTitle, { color: theme.colors.onSurface }]}
            >
              {t('accessibility')}
            </Text>
            
            <List.Item
              title={t('large_text')}
              description="Increase text size for better readability"
              left={(props) => <List.Icon {...props} icon="format-size" />}
              right={() => (
                <Switch
                  value={settings.largeText}
                  onValueChange={() => handleAccessibilityToggle('largeText')}
                  color={theme.colors.primary}
                />
              )}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title={t('voice_prompts')}
              description="Enable voice feedback for actions"
              left={(props) => <List.Icon {...props} icon="volume-high" />}
              right={() => (
                <Switch
                  value={settings.voicePrompts}
                  onValueChange={() => handleAccessibilityToggle('voicePrompts')}
                  color={theme.colors.primary}
                />
              )}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title={t('high_contrast')}
              description="Increase contrast for better visibility"
              left={(props) => <List.Icon {...props} icon="contrast" />}
              right={() => (
                <Switch
                  value={settings.highContrast}
                  onValueChange={() => handleAccessibilityToggle('highContrast')}
                  color={theme.colors.primary}
                />
              )}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title="Screen Reader"
              description="Optimize for screen readers"
              left={(props) => <List.Icon {...props} icon="accessibility" />}
              right={() => (
                <Switch
                  value={settings.screenReader}
                  onValueChange={() => handleAccessibilityToggle('screenReader')}
                  color={theme.colors.primary}
                />
              )}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
          </Card.Content>
        </Card>

        {/* Data Management */}
        <Card style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.sectionTitle, { color: theme.colors.onSurface }]}
            >
              Data Management
            </Text>
            
            <List.Item
              title={t('export')}
              description="Export your forms and settings"
              left={(props) => <List.Icon {...props} icon="download" />}
              onPress={handleExportData}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title={t('import')}
              description="Import forms from another device"
              left={(props) => <List.Icon {...props} icon="upload" />}
              onPress={() => console.log('Import data')}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title={t('delete')}
              description="Clear all data and settings"
              left={(props) => <List.Icon {...props} icon="delete" color={theme.colors.error} />}
              onPress={handleClearData}
              titleStyle={[settings.largeText ? { fontSize: 18 } : {}, { color: theme.colors.error }]}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
          </Card.Content>
        </Card>

        {/* App Information */}
        <Card style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.sectionTitle, { color: theme.colors.onSurface }]}
            >
              {t('about')}
            </Text>
            
            <List.Item
              title={t('version')}
              description="1.0.0 (Build 1)"
              left={(props) => <List.Icon {...props} icon="information" />}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title={t('privacy_policy')}
              description="Read our privacy policy"
              left={(props) => <List.Icon {...props} icon="shield-check" />}
              onPress={() => console.log('Open privacy policy')}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
            
            <Divider />
            
            <List.Item
              title={t('terms_of_service')}
              description="Read our terms of service"
              left={(props) => <List.Icon {...props} icon="file-document" />}
              onPress={() => console.log('Open terms of service')}
              titleStyle={settings.largeText ? { fontSize: 18 } : {}}
              descriptionStyle={settings.largeText ? { fontSize: 16 } : {}}
            />
          </Card.Content>
        </Card>

        {/* Share App */}
        <Card style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.sectionTitle, { color: theme.colors.onSurface }]}
            >
              Share Formly AI
            </Text>
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={[styles.shareDescription, { color: theme.colors.onSurfaceVariant }]}
            >
              Help others discover Formly AI and make form filling easier for everyone.
            </Text>
            <Button
              mode="contained"
              onPress={handleShareApp}
              style={styles.shareButton}
              icon="share"
            >
              {t('share')} Formly AI
            </Button>
          </Card.Content>
        </Card>

        {/* Offline Status */}
        <Surface style={[styles.offlineStatus, { backgroundColor: theme.colors.surfaceVariant }]}>
          <Ionicons name="wifi" size={20} color={theme.colors.tertiary} />
          <Text
            variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
            style={{ color: theme.colors.tertiary, marginLeft: 8 }}
          >
            {t('offline')} - All features work without internet
          </Text>
        </Surface>
      </ScrollView>

      {/* Language Selection Modal */}
      {showLanguageModal && (
        <View style={styles.modalOverlay}>
          <Surface style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.modalTitle, { color: theme.colors.onSurface }]}
            >
              Select Language
            </Text>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageOption,
                  language === lang.code && { backgroundColor: theme.colors.primaryContainer }
                ]}
                onPress={() => handleLanguageChange(lang.code)}
              >
                <Text style={styles.languageFlagModal}>{lang.flag}</Text>
                <Text
                  variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                  style={[
                    styles.languageName,
                    { color: theme.colors.onSurface }
                  ]}
                >
                  {lang.name}
                </Text>
                {language === lang.code && (
                  <Ionicons name="checkmark" size={20} color={theme.colors.primary} />
                )}
              </TouchableOpacity>
            ))}
            <Button
              mode="outlined"
              onPress={() => setShowLanguageModal(false)}
              style={styles.cancelButton}
            >
              {t('cancel')}
            </Button>
          </Surface>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 15,
    flex: 1,
  },
  headerTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 20,
    borderRadius: 12,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  languageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageFlag: {
    fontSize: 24,
    marginRight: 12,
  },
  languageDetails: {
    flex: 1,
  },
  shareDescription: {
    marginBottom: 16,
    lineHeight: 20,
  },
  shareButton: {
    borderRadius: 8,
  },
  offlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    width: '80%',
    maxHeight: '70%',
    borderRadius: 16,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  languageFlagModal: {
    fontSize: 20,
    marginRight: 12,
  },
  languageName: {
    flex: 1,
    fontWeight: '500',
  },
  cancelButton: {
    marginTop: 16,
  },
});

export default SettingsScreen; 