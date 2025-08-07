import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  useTheme,
  Surface,
  Avatar,
  IconButton,
  Card,
  Chip,
} from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { LinearGradient } from 'expo-linear-gradient';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type: 'text' | 'suggestion' | 'form_help';
}

const ChatScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useLanguage();
  const { settings, speak } = useAccessibility();
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello! I'm your AI form assistant. I can help you with any questions about forms, guide you through the process, and even help you fill them out. What would you like to know?`,
      sender: 'ai',
      timestamp: new Date(),
      type: 'text',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const scrollViewRef = useRef<ScrollView>(null);

  const quickSuggestions = [
    'How do I apply for Medicaid?',
    'What documents do I need for SNAP?',
    'Help me fill out a tax form',
    'How to get a government ID?',
    'School enrollment forms',
    'Immigration paperwork help',
  ];

  const formHelpTopics = [
    {
      title: 'Personal Information',
      description: 'Help with name, address, contact details',
      icon: 'person',
    },
    {
      title: 'Income Verification',
      description: 'Documents and proof of income',
      icon: 'cash',
    },
    {
      title: 'Household Members',
      description: 'Adding family members to forms',
      icon: 'people',
    },
    {
      title: 'Supporting Documents',
      description: 'What documents you need to provide',
      icon: 'document',
    },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text',
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
      speak(aiResponse);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('medicaid') || input.includes('health')) {
      return `To apply for Medicaid, you'll need to provide:

• Personal identification (driver's license, birth certificate)
• Proof of income (pay stubs, tax returns)
• Proof of citizenship or legal status
• Information about household members
• Medical expenses (if any)

Would you like me to help you with a specific part of the application?`;
    }
    
    if (input.includes('snap') || input.includes('food') || input.includes('nutrition')) {
      return `For SNAP benefits, you'll typically need:

• Social Security numbers for all household members
• Proof of income (pay stubs, unemployment benefits)
• Proof of expenses (rent, utilities, child care)
• Bank account information
• Immigration status (if applicable)

The application usually takes 30 days to process. Should I help you gather these documents?`;
    }
    
    if (input.includes('tax') || input.includes('irs')) {
      return `For tax forms, you'll need:

• W-2 forms from all employers
• 1099 forms (interest, dividends, etc.)
• Previous year's tax return
• Social Security numbers for dependents
• Receipts for deductions

Which specific tax form are you working on? I can provide step-by-step guidance.`;
    }
    
    if (input.includes('id') || input.includes('identification')) {
      return `To get a government ID, you'll need:

• Birth certificate or passport
• Social Security card
• Proof of address (utility bill, lease)
• Proof of legal status (if applicable)
• Payment for fees

Most states require you to apply in person. Would you like help finding the nearest office?`;
    }
    
    if (input.includes('school') || input.includes('enrollment')) {
      return `For school enrollment, you'll typically need:

• Birth certificate
• Immunization records
• Proof of address
• Parent/guardian identification
• Emergency contact information
• Previous school records (if transferring)

What grade level are you enrolling for? I can provide specific guidance.`;
    }
    
    if (input.includes('immigration') || input.includes('citizenship')) {
      return `Immigration forms can be complex. You'll need:

• Passport and visa information
• Birth certificate and marriage certificate
• Employment history
• Criminal record (if any)
• Financial support documentation
• Photos and fingerprints

Which specific immigration form are you working on? I can help break down the requirements.`;
    }
    
    return `I understand you're asking about "${userInput}". I can help you with various types of forms including:

• Government benefits (Medicaid, SNAP, Social Security)
• Tax forms and returns
• Identification documents
• School enrollment
• Immigration and citizenship
• Housing applications

Could you be more specific about what you need help with? I can provide detailed guidance and even help you fill out the forms step by step.`;
  };

  const handleSuggestionPress = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const handleFormHelpPress = (topic: any) => {
    const helpMessage = `I can help you with ${topic.title.toLowerCase()}. This typically involves:

• Gathering required documents
• Understanding what information is needed
• Filling out the forms correctly
• Submitting the application

Would you like me to guide you through the ${topic.title.toLowerCase()} process step by step?`;
    
    const aiMessage: Message = {
      id: Date.now().toString(),
      text: helpMessage,
      sender: 'ai',
      timestamp: new Date(),
      type: 'form_help',
    };

    setMessages(prev => [...prev, aiMessage]);
    speak(helpMessage);
  };

  const renderMessage = (message: Message) => {
    const isUser = message.sender === 'user';
    
    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.aiMessageContainer,
        ]}
      >
        {!isUser && (
          <Avatar.Icon
            size={32}
            icon="robot"
            style={[styles.avatar, { backgroundColor: theme.colors.primary }]}
          />
        )}
        <Surface
          style={[
            styles.messageBubble,
            isUser ? styles.userMessageBubble : styles.aiMessageBubble,
            { backgroundColor: isUser ? theme.colors.primary : theme.colors.surface },
          ]}
        >
          <Text
            variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
            style={[
              styles.messageText,
              { color: isUser ? 'white' : theme.colors.onSurface },
            ]}
          >
            {message.text}
          </Text>
          <Text
            variant="labelSmall"
            style={[
              styles.timestamp,
              { color: isUser ? 'rgba(255,255,255,0.7)' : theme.colors.onSurfaceVariant },
            ]}
          >
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </Surface>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Avatar.Icon
            size={48}
            icon="robot"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          />
          <View style={styles.headerText}>
            <Text
              variant={settings.largeText ? 'titleLarge' : 'headlineSmall'}
              style={[styles.headerTitle, { color: 'white' }]}
            >
              {t('chat_title')}
            </Text>
            <Text
              variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
              style={[styles.headerSubtitle, { color: 'rgba(255,255,255,0.9)' }]}
            >
              {t('chat_subtitle')}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(renderMessage)}
          
          {isTyping && (
            <View style={styles.typingContainer}>
              <Avatar.Icon
                size={32}
                icon="robot"
                style={[styles.avatar, { backgroundColor: theme.colors.primary }]}
              />
              <Surface style={[styles.typingBubble, { backgroundColor: theme.colors.surface }]}>
                <Text
                  variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  {t('thinking')}...
                </Text>
              </Surface>
            </View>
          )}

          {/* Quick Suggestions */}
          {messages.length === 1 && (
            <View style={styles.suggestionsContainer}>
              <Text
                variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                style={[styles.suggestionsTitle, { color: theme.colors.onSurface }]}
              >
                Quick Questions:
              </Text>
              <View style={styles.suggestionsGrid}>
                {quickSuggestions.map((suggestion, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionChip}
                    onPress={() => handleSuggestionPress(suggestion)}
                  >
                    <Text
                      variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                      style={{ color: theme.colors.primary }}
                    >
                      {suggestion}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Form Help Topics */}
          {messages.length === 1 && (
            <View style={styles.helpTopicsContainer}>
              <Text
                variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                style={[styles.helpTopicsTitle, { color: theme.colors.onSurface }]}
              >
                Common Form Topics:
              </Text>
              <View style={styles.helpTopicsGrid}>
                {formHelpTopics.map((topic, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.helpTopicCard}
                    onPress={() => handleFormHelpPress(topic)}
                  >
                    <Card style={[styles.topicCard, { backgroundColor: theme.colors.surface }]}>
                      <Card.Content style={styles.topicCardContent}>
                        <Ionicons name={topic.icon as any} size={24} color={theme.colors.primary} />
                        <Text
                          variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
                          style={[styles.topicTitle, { color: theme.colors.onSurface }]}
                        >
                          {topic.title}
                        </Text>
                        <Text
                          variant={settings.largeText ? 'bodyMedium' : 'bodySmall'}
                          style={[styles.topicDescription, { color: theme.colors.onSurfaceVariant }]}
                        >
                          {topic.description}
                        </Text>
                      </Card.Content>
                    </Card>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            mode="outlined"
            placeholder={t('type_message')}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={() => sendMessage(inputText)}
            style={styles.textInput}
            multiline
            maxLength={500}
            right={
              <TextInput.Icon
                icon="send"
                onPress={() => sendMessage(inputText)}
                disabled={!inputText.trim()}
              />
            }
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  headerTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    opacity: 0.9,
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  aiMessageContainer: {
    justifyContent: 'flex-start',
  },
  avatar: {
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    elevation: 1,
  },
  userMessageBubble: {
    borderBottomRightRadius: 4,
  },
  aiMessageBubble: {
    borderBottomLeftRadius: 4,
  },
  messageText: {
    lineHeight: 20,
  },
  timestamp: {
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  typingContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  typingBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    elevation: 1,
  },
  suggestionsContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  suggestionsTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  suggestionsGrid: {
    gap: 8,
  },
  suggestionChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  helpTopicsContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  helpTopicsTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  helpTopicsGrid: {
    gap: 12,
  },
  helpTopicCard: {
    marginBottom: 8,
  },
  topicCard: {
    elevation: 1,
    borderRadius: 12,
  },
  topicCardContent: {
    alignItems: 'center',
    padding: 16,
  },
  topicTitle: {
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  topicDescription: {
    textAlign: 'center',
    lineHeight: 18,
  },
  inputContainer: {
    padding: 16,
    paddingTop: 8,
  },
  textInput: {
    borderRadius: 24,
  },
});

export default ChatScreen; 