import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { AntDesign } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';

export const PhotoPiker = ({ onPick, setPikerVisible }) => {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const requestedPermission = useRef(false);
  const [facing, setFacing] = useState('back');
  const [flash, setFlash] = useState('auto');

  useEffect(() => {
    if (permission && !permission.granted && !requestedPermission.current) {
      requestedPermission.current = true;
      requestPermission();
    }
  }, [permission, requestPermission]);

  if (!permission) {
    return <View />;
  }
  if (!permission.granted) {
    return <Text>Ошибка доступа к камере</Text>;
  }

  const flashHandler = () => {
    if (flash === 'auto') setFlash('on');
    if (flash === 'on') setFlash('off');
    if (flash === 'off') setFlash('auto');
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      const data = await cameraRef.current.takePictureAsync();
      onPick(data.uri);
      setPikerVisible(false);
    }
  };

  return (
      <CameraView
        style={styles.camera}
        facing={facing}
        flash={flash}
        ref={cameraRef}
      >
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.flipButton}
            onPress={() => {
              setFacing(facing === 'back' ? 'front' : 'back');
            }}>
            <AntDesign name="retweet" size={34} color="black" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.flashButton}
            onPress={flashHandler}>
            {flash === 'auto' && <MaterialIcons name="flash-auto" size={34} color="black" />}
            {flash === 'on' && <MaterialIcons name="flash-on" size={34} color="black" />}
            {flash === 'off' && <MaterialIcons name="flash-off" size={34} color="black" />}
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.backButton} onPress={() => setPikerVisible(false)} >
            <AntDesign name="arrow-left" size={34} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.photoButton} onPress={takePicture} >
            <AntDesign name="camera" size={44} color="black" />
        </TouchableOpacity>
      </CameraView>
  );
}


const styles = StyleSheet.create({
    camera:{
        aspectRatio: 1,
    },
    buttonContainer: {
        flex: 1,
        flexDirection: 'row-reverse',
        alignItems: 'flex-end',
        marginBottom: -40
    },
    photoButton: {
        borderWidth: 2,
        borderRadius: 20,
        borderColor: 'white',
        height: 50,
        width:50,
        backgroundColor: 'white',
        alignSelf: 'center'
    },
    flipButton: {
        borderWidth: 2,
        borderRadius: 20,
        borderColor: 'white',
        height: 40,
        width:40,
        backgroundColor: 'white',
        marginLeft: 10,
    },
    flashButton: {
        borderWidth: 2,
        borderRadius: 20,
        borderColor: 'white',
        height: 40,
        width:40,
        backgroundColor: 'white',
    },
    backButton: {
        borderWidth: 2,
        borderRadius: 20,
        borderColor: 'white',
        height: 40,
        width:40,
        backgroundColor: 'white',
        marginBottom: -40
    }
    });
