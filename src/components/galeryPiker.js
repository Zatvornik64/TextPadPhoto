import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export async function galeryPiker  (onPick) {
    // Ask the user for the permission to access the media library 
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Нет доступа", "Вы не разрешили доступ к фотографиям!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync();

    if (!result.canceled && result.assets?.length) {
      onPick(result.assets[0].uri);
    }
  }
