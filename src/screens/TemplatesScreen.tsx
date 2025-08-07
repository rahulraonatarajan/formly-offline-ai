import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  useTheme,
  Searchbar,
  Chip,
  Surface,
  IconButton,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface FormTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  fields: string[];
  estimatedTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const TemplatesScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useLanguage();
  const { settings, speak } = useAccessibility();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const formTemplates: FormTemplate[] = [
    {
      id: 'medicaid',
      title: t('medicaid'),
      description: 'Apply for Medicaid health coverage assistance',
      category: 'health',
      icon: 'medical',
      color: '#2563EB',
      fields: ['Personal Information', 'Income Details', 'Household Members', 'Medical Expenses'],
      estimatedTime: '15-20 minutes',
      difficulty: 'medium',
    },
    {
      id: 'snap',
      title: t('snap'),
      description: 'Apply for Supplemental Nutrition Assistance Program',
      category: 'benefits',
      icon: 'restaurant',
      color: '#059669',
      fields: ['Personal Information', 'Income Verification', 'Household Size', 'Expenses'],
      estimatedTime: '20-25 minutes',
      difficulty: 'medium',
    },
    {
      id: 'id_application',
      title: t('id_application'),
      description: 'Apply for government-issued identification',
      category: 'identification',
      icon: 'card',
      color: '#7C3AED',
      fields: ['Personal Information', 'Proof of Identity', 'Proof of Address', 'Photo'],
      estimatedTime: '10-15 minutes',
      difficulty: 'easy',
    },
    {
      id: 'tax_forms',
      title: t('tax_forms'),
      description: 'Complete your annual tax return forms',
      category: 'tax',
      icon: 'calculator',
      color: '#DC2626',
      fields: ['Personal Information', 'Income Sources', 'Deductions', 'Dependents'],
      estimatedTime: '30-45 minutes',
      difficulty: 'hard',
    },
    {
      id: 'school_forms',
      title: t('school_forms'),
      description: 'Complete school enrollment and registration forms',
      category: 'education',
      icon: 'school',
      color: '#EA580C',
      fields: ['Student Information', 'Parent/Guardian Details', 'Emergency Contacts', 'Medical Information'],
      estimatedTime: '15-20 minutes',
      difficulty: 'easy',
    },
    {
      id: 'immigration',
      title: t('immigration'),
      description: 'Complete immigration and citizenship forms',
      category: 'immigration',
      icon: 'flag',
      color: '#0891B2',
      fields: ['Personal Information', 'Immigration History', 'Supporting Documents', 'Biometric Data'],
      estimatedTime: '45-60 minutes',
      difficulty: 'hard',
    },
    {
      id: 'housing',
      title: t('housing'),
      description: 'Apply for housing assistance and rental programs',
      category: 'housing',
      icon: 'home',
      color: '#16A34A',
      fields: ['Personal Information', 'Income Verification', 'Housing History', 'References'],
      estimatedTime: '25-30 minutes',
      difficulty: 'medium',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Forms', icon: 'apps' },
    { id: 'health', label: 'Health', icon: 'medical' },
    { id: 'benefits', label: 'Benefits', icon: 'gift' },
    { id: 'identification', label: 'ID', icon: 'card' },
    { id: 'tax', label: 'Tax', icon: 'calculator' },
    { id: 'education', label: 'Education', icon: 'school' },
    { id: 'immigration', label: 'Immigration', icon: 'flag' },
    { id: 'housing', label: 'Housing', icon: 'home' },
  ];

  const filteredTemplates = formTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return theme.colors.tertiary;
      case 'medium':
        return theme.colors.primary;
      case 'hard':
        return theme.colors.error;
      default:
        return theme.colors.outline;
    }
  };

  const handleTemplatePress = (template: FormTemplate) => {
    speak(`Opening ${template.title} template`);
    // In a real app, this would navigate to the form builder
    console.log('Opening template:', template.id);
  };

  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId);
    speak(`Filtering by ${categories.find(c => c.id === categoryId)?.label}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <Text
          variant={settings.largeText ? 'headlineMedium' : 'headlineLarge'}
          style={[styles.headerTitle, { color: 'white' }]}
        >
          {t('templates_title')}
        </Text>
        <Text
          variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
          style={[styles.headerSubtitle, { color: 'rgba(255,255,255,0.9)' }]}
        >
          {t('select_template')}
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Search templates..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            iconColor={theme.colors.primary}
          />
        </View>

        {/* Category Filters */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => handleCategoryPress(category.id)}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.id && { backgroundColor: theme.colors.primary }
                ]}
              >
                <Ionicons
                  name={category.icon as any}
                  size={16}
                  color={selectedCategory === category.id ? 'white' : theme.colors.primary}
                />
                <Text
                  variant="labelMedium"
                  style={[
                    styles.categoryText,
                    { color: selectedCategory === category.id ? 'white' : theme.colors.primary }
                  ]}
                >
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Templates Grid */}
        <View style={styles.templatesContainer}>
          {filteredTemplates.map((template) => (
            <TouchableOpacity
              key={template.id}
              style={styles.templateCard}
              onPress={() => handleTemplatePress(template)}
              activeOpacity={0.7}
            >
              <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
                <Card.Content style={styles.cardContent}>
                  {/* Header */}
                  <View style={styles.cardHeader}>
                    <View style={[styles.iconContainer, { backgroundColor: template.color + '20' }]}>
                      <Ionicons name={template.icon as any} size={24} color={template.color} />
                    </View>
                    <View style={styles.headerInfo}>
                      <Text
                        variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                        style={[styles.templateTitle, { color: theme.colors.onSurface }]}
                      >
                        {template.title}
                      </Text>
                      <Chip
                        mode="outlined"
                        textStyle={{ color: getDifficultyColor(template.difficulty) }}
                        style={{ borderColor: getDifficultyColor(template.difficulty) }}
                        compact
                      >
                        {template.difficulty}
                      </Chip>
                    </View>
                  </View>

                  {/* Description */}
                  <Text
                    variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
                    style={[styles.description, { color: theme.colors.onSurfaceVariant }]}
                    numberOfLines={2}
                  >
                    {template.description}
                  </Text>

                  {/* Fields Preview */}
                  <View style={styles.fieldsContainer}>
                    <Text
                      variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                      style={[styles.fieldsTitle, { color: theme.colors.onSurface }]}
                    >
                      Required Fields:
                    </Text>
                    <View style={styles.fieldsList}>
                      {template.fields.slice(0, 3).map((field, index) => (
                        <Text
                          key={index}
                          variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                          style={[styles.fieldItem, { color: theme.colors.onSurfaceVariant }]}
                        >
                          • {field}
                        </Text>
                      ))}
                      {template.fields.length > 3 && (
                        <Text
                          variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                          style={[styles.fieldItem, { color: theme.colors.primary }]}
                        >
                          +{template.fields.length - 3} more
                        </Text>
                      )}
                    </View>
                  </View>

                  {/* Footer */}
                  <View style={styles.cardFooter}>
                    <View style={styles.footerInfo}>
                      <Ionicons name="time" size={16} color={theme.colors.onSurfaceVariant} />
                      <Text
                        variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                        style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}
                      >
                        {template.estimatedTime}
                      </Text>
                    </View>
                    <Button
                      mode="contained"
                      onPress={() => handleTemplatePress(template)}
                      style={[styles.startButton, { backgroundColor: template.color }]}
                      labelStyle={{ color: 'white' }}
                    >
                      Start
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {filteredTemplates.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-text" size={64} color={theme.colors.outline} />
            <Text
              variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
              style={[styles.emptyTitle, { color: theme.colors.onSurface }]}
            >
              No templates found
            </Text>
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={[styles.emptySubtitle, { color: theme.colors.onSurfaceVariant }]}
            >
              Try adjusting your search or category filter
            </Text>
          </View>
        )}
      </ScrollView>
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
  headerTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  searchBar: {
    borderRadius: 12,
    elevation: 2,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  categoryText: {
    marginLeft: 6,
    fontWeight: '500',
  },
  templatesContainer: {
    padding: 20,
    paddingTop: 0,
  },
  templateCard: {
    marginBottom: 16,
  },
  card: {
    elevation: 2,
    borderRadius: 16,
  },
  cardContent: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  templateTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    marginBottom: 16,
    lineHeight: 20,
  },
  fieldsContainer: {
    marginBottom: 16,
  },
  fieldsTitle: {
    fontWeight: '500',
    marginBottom: 8,
  },
  fieldsList: {
    gap: 4,
  },
  fieldItem: {
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    marginLeft: 4,
  },
  startButton: {
    borderRadius: 8,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
  },
});

export default TemplatesScreen; 