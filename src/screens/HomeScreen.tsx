import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  useTheme,
  Surface,
  Avatar,
  Chip,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const { t } = useLanguage();
  const { settings, speak } = useAccessibility();

  const quickActions = [
    {
      id: 'scan',
      title: t('scan_form'),
      subtitle: t('scan_subtitle'),
      icon: 'camera',
      color: '#2563EB',
      onPress: () => {
        speak(t('scan_form'));
        navigation.navigate('Scan' as never);
      },
    },
    {
      id: 'chat',
      title: t('chat_assistant'),
      subtitle: 'Get AI help with forms',
      icon: 'chatbubbles',
      color: '#7C3AED',
      onPress: () => {
        speak(t('chat_assistant'));
        navigation.navigate('Chat' as never);
      },
    },
    {
      id: 'templates',
      title: t('templates'),
      subtitle: 'Pre-built form templates',
      icon: 'document-text',
      color: '#059669',
      onPress: () => {
        speak(t('templates'));
        navigation.navigate('Templates' as never);
      },
    },
  ];

  const recentForms = [
    { id: '1', name: 'Medicaid Application', date: '2024-01-15', status: 'completed' },
    { id: '2', name: 'SNAP Benefits Form', date: '2024-01-10', status: 'in_progress' },
    { id: '3', name: 'Tax Return Form', date: '2024-01-05', status: 'draft' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return theme.colors.tertiary;
      case 'in_progress':
        return theme.colors.primary;
      case 'draft':
        return theme.colors.outline;
      default:
        return theme.colors.outline;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in_progress':
        return 'In Progress';
      case 'draft':
        return 'Draft';
      default:
        return 'Unknown';
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Avatar.Icon
            size={60}
            icon="robot"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          />
          <View style={styles.headerText}>
            <Text
              variant={settings.largeText ? 'headlineMedium' : 'headlineLarge'}
              style={[styles.welcomeText, { color: 'white' }]}
            >
              {t('welcome')}
            </Text>
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={[styles.subtitleText, { color: 'rgba(255,255,255,0.9)' }]}
            >
              {t('subtitle')}
            </Text>
          </View>
        </View>
        
        {/* Offline Status */}
        <Surface style={styles.offlineStatus}>
          <Ionicons name="wifi" size={16} color={theme.colors.tertiary} />
          <Text variant="labelSmall" style={{ color: theme.colors.tertiary, marginLeft: 4 }}>
            {t('offline')}
          </Text>
        </Surface>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text
          variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
          style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
        >
          {t('quick_actions')}
        </Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.actionCard}
              onPress={action.onPress}
              activeOpacity={0.7}
            >
              <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
                <Card.Content style={styles.cardContent}>
                  <View style={[styles.iconContainer, { backgroundColor: action.color + '20' }]}>
                    <Ionicons name={action.icon as any} size={32} color={action.color} />
                  </View>
                  <Text
                    variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                    style={[styles.actionTitle, { color: theme.colors.onSurface }]}
                  >
                    {action.title}
                  </Text>
                  <Text
                    variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                    style={[styles.actionSubtitle, { color: theme.colors.onSurfaceVariant }]}
                    numberOfLines={2}
                  >
                    {action.subtitle}
                  </Text>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Forms */}
      <View style={styles.section}>
        <Text
          variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
          style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
        >
          {t('recent_forms')}
        </Text>
        {recentForms.map((form) => (
          <Card
            key={form.id}
            style={[styles.formCard, { backgroundColor: theme.colors.surface }]}
          >
            <Card.Content style={styles.formCardContent}>
              <View style={styles.formInfo}>
                <Text
                  variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                  style={{ color: theme.colors.onSurface }}
                >
                  {form.name}
                </Text>
                <Text
                  variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  {form.date}
                </Text>
              </View>
              <Chip
                mode="outlined"
                textStyle={{ color: getStatusColor(form.status) }}
                style={{ borderColor: getStatusColor(form.status) }}
              >
                {getStatusText(form.status)}
              </Chip>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Features Highlight */}
      <View style={styles.section}>
        <Text
          variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
          style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
        >
          Features
        </Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureItem}>
            <Ionicons name="bulb" size={24} color={theme.colors.primary} />
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={{ color: theme.colors.onSurface, marginTop: 4 }}
            >
              Offline AI
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="camera" size={24} color={theme.colors.secondary} />
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={{ color: theme.colors.onSurface, marginTop: 4 }}
            >
              Scan & Explain
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="globe" size={24} color={theme.colors.tertiary} />
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={{ color: theme.colors.onSurface, marginTop: 4 }}
            >
              Multilingual
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="share" size={24} color={theme.colors.primary} />
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={{ color: theme.colors.onSurface, marginTop: 4 }}
            >
              P2P Share
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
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
    marginBottom: 20,
  },
  headerText: {
    marginLeft: 15,
    flex: 1,
  },
  welcomeText: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitleText: {
    opacity: 0.9,
  },
  offlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    flex: 1,
  },
  card: {
    elevation: 2,
    borderRadius: 16,
  },
  cardContent: {
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  actionSubtitle: {
    textAlign: 'center',
    lineHeight: 18,
  },
  formCard: {
    marginBottom: 12,
    elevation: 1,
    borderRadius: 12,
  },
  formCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  formInfo: {
    flex: 1,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  featureItem: {
    alignItems: 'center',
    width: (width - 60) / 2,
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
  },
});

export default HomeScreen; 