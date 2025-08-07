import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  useTheme,
  Surface,
  IconButton,
  Portal,
  Modal,
} from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const ScanScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useLanguage();
  const { settings, speak } = useAccessibility();
  
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string>('');
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    (async () => {
      const imagePickerStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (imagePickerStatus.status !== 'granted') {
        Alert.alert('Permission needed', 'Permission to access camera roll is required!');
      }
      setHasPermission(imagePickerStatus.status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    try {
      setIsScanning(true);
      speak(t('scanning'));
      
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        // Process the image
        const processedImage = await ImageManipulator.manipulateAsync(
          result.assets[0].uri,
          [{ resize: { width: 1024 } }],
          { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
        );

        setScannedImage(processedImage.uri);
        await processImageWithAI(processedImage.uri);
      }
      
    } catch (error) {
      console.error('Error taking picture:', error);
      Alert.alert('Error', 'Failed to take picture. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const pickImageFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setIsScanning(true);
        speak(t('processing'));
        
        setScannedImage(result.assets[0].uri);
        await processImageWithAI(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const processImageWithAI = async (imageUri: string) => {
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock AI response - in a real app, this would call an AI service
      const mockExplanation = `This appears to be a government form. I can see the following fields:

• Personal Information Section
• Address Details
• Income Information
• Employment History
• Signature Required

The form seems to be requesting personal and financial information. Please ensure you have all required documents before filling it out.`;

      setExplanation(mockExplanation);
      setShowExplanation(true);
      speak(t('explanation'));
      
    } catch (error) {
      console.error('Error processing image:', error);
      Alert.alert('Error', 'Failed to process image. Please try again.');
    }
  };

  const retakePicture = () => {
    setScannedImage(null);
    setExplanation('');
    setShowExplanation(false);
  };

  const shareExplanation = () => {
    // In a real app, this would implement sharing functionality
    Alert.alert('Share', 'Sharing explanation...');
  };

  if (hasPermission === null) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text variant="headlineSmall" style={{ color: theme.colors.onBackground }}>
          No access to camera
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
          Please grant camera permissions to use this feature.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {!scannedImage ? (
        // Camera View
        <View style={styles.cameraContainer}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.secondary]}
            style={styles.cameraOverlay}
          >
            {/* Header */}
            <View style={styles.cameraHeader}>
              <Text
                variant={settings.largeText ? 'titleLarge' : 'titleMedium'}
                style={[styles.cameraTitle, { color: 'white' }]}
              >
                {t('scan_title')}
              </Text>
              <Text
                variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
                style={[styles.cameraSubtitle, { color: 'rgba(255,255,255,0.9)' }]}
              >
                {t('scan_subtitle')}
              </Text>
            </View>

            {/* Camera Controls */}
            <View style={styles.cameraControls}>
              <TouchableOpacity
                style={styles.galleryButton}
                onPress={pickImageFromGallery}
                disabled={isScanning}
              >
                <Ionicons name="images" size={24} color="white" />
                <Text style={styles.buttonText}>{t('choose_from_gallery')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.captureButton, isScanning && styles.captureButtonDisabled]}
                onPress={takePicture}
                disabled={isScanning}
              >
                {isScanning ? (
                  <ActivityIndicator size="large" color="white" />
                ) : (
                  <View style={styles.captureButtonInner} />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.flipButton}
                onPress={() => console.log('Flip camera')}
                disabled={isScanning}
              >
                <Ionicons name="camera-reverse" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      ) : (
        // Results View
        <ScrollView style={styles.resultsContainer}>
          <View style={styles.resultsHeader}>
            <Text
              variant={settings.largeText ? 'headlineMedium' : 'headlineLarge'}
              style={[styles.resultsTitle, { color: theme.colors.onBackground }]}
            >
              {t('explanation')}
            </Text>
            <IconButton
              icon="close"
              size={24}
              onPress={retakePicture}
              iconColor={theme.colors.onSurface}
            />
          </View>

          <Card style={[styles.imageCard, { backgroundColor: theme.colors.surface }]}>
            <Card.Cover source={{ uri: scannedImage }} style={styles.scannedImage} />
          </Card>

          <Card style={[styles.explanationCard, { backgroundColor: theme.colors.surface }]}>
            <Card.Content>
              <Text
                variant={settings.largeText ? 'bodyLarge' : 'bodyMedium'}
                style={{ color: theme.colors.onSurface, lineHeight: 24 }}
              >
                {explanation}
              </Text>
            </Card.Content>
          </Card>

          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              onPress={retakePicture}
              style={styles.actionButton}
              icon="camera"
            >
              {t('take_photo')}
            </Button>
            <Button
              mode="contained"
              onPress={shareExplanation}
              style={styles.actionButton}
              icon="share"
            >
              {t('share')}
            </Button>
          </View>
        </ScrollView>
      )}

      {/* Loading Modal */}
      <Portal>
        <Modal
          visible={isScanning}
          dismissable={false}
          contentContainerStyle={styles.loadingModal}
        >
          <Surface style={styles.loadingContent}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text
              variant={settings.largeText ? 'titleMedium' : 'titleSmall'}
              style={{ color: theme.colors.onSurface, marginTop: 16 }}
            >
              {t('processing')}
            </Text>
          </Surface>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cameraContainer: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  cameraHeader: {
    alignItems: 'center',
    marginTop: 60,
  },
  cameraTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cameraSubtitle: {
    textAlign: 'center',
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  galleryButton: {
    alignItems: 'center',
    padding: 16,
  },
  buttonText: {
    color: 'white',
    marginTop: 4,
    fontSize: 12,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'white',
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  },
  flipButton: {
    padding: 16,
  },
  resultsContainer: {
    flex: 1,
    padding: 20,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  resultsTitle: {
    fontWeight: 'bold',
  },
  imageCard: {
    marginBottom: 20,
    borderRadius: 12,
  },
  scannedImage: {
    height: 200,
    borderRadius: 12,
  },
  explanationCard: {
    marginBottom: 20,
    borderRadius: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  loadingModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
  },
});

export default ScanScreen; 