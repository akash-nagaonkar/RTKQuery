/* eslint-disable react-native/no-inline-styles */
// import React from 'react';
// import { StyleSheet, View, Image, Text } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import GlassCard from './components/GlassCard';
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FaceVerificationScreen } from './screens/FaceVerificationScreen';
import { View, Text, Button, Linking, Alert } from 'react-native';
import { Camera } from 'react-native-vision-camera';

export const CameraPermissionWrapper = ({ children }) => {
  const [permission, setPermission] = useState<'granted' | 'denied' | 'not-determined'>('not-determined');

  const checkPermission = async () => {
    const status = await Camera.getCameraPermissionStatus();
    setPermission(status);
  };

  const requestPermission = async () => {
    const status = await Camera.requestCameraPermission();

    if (status === 'denied') {
      Alert.alert(
        'Permission Required',
        'Please enable camera permission from settings',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
    }

    setPermission(status);
  };

  useEffect(() => {
    checkPermission();
  }, []);

  if (permission !== 'granted') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ marginBottom: 10 }}>Camera permission required</Text>
        <Button title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  return children;
};

const App: React.FC = () => {
  return (
    // <SafeAreaView style={{ flex: 1 }}>
    //   <LinearGradient
    //     colors={['#C86DD7', '#9C5BD9', '#6A4FD8']}
    //     start={{ x: 0, y: 0 }}
    //     end={{ x: 1, y: 1 }}
    //     style={styles.background}
    //   >
    //     <Image
    //       source={require('./assets/eagle.webp')}
    //       style={styles.abstract}
    //     />

    //     <View style={styles.container}>
    //       <GlassCard style={styles.phoneCard}>
    //         <View style={styles.phoneRow}>
    //           <Text style={styles.phoneText}>+66</Text>
    //           <View style={styles.divider} />
    //           <Text style={styles.phoneText}>(425)-555-1212</Text>
    //         </View>
    //       </GlassCard>

    //       <View style={styles.otpRow}>
    //         {[1, 2, 3, 4, 5].map(num => (
    //           <GlassCard key={num} style={styles.otpBox}>
    //             <Text style={styles.otpText}>{num}</Text>
    //           </GlassCard>
    //         ))}
    //       </View>
    //     </View>
    //   </LinearGradient>
    // </SafeAreaView>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <CameraPermissionWrapper>
          <FaceVerificationScreen />
        </CameraPermissionWrapper>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//   },

//   abstract: {
//     position: 'absolute',
//     width: '100%',
//     height: '100%',
//     resizeMode: 'contain',
//     transform: [{ translateY: 200 }, { rotateZ: '-55deg' }, { scale: 1.5 }],
//   },

//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: 40,
//     paddingHorizontal: 20,
//   },

//   phoneCard: {
//     width: '100%',
//     height: 70,
//     borderRadius: 20,
//     paddingHorizontal: 20,
//     justifyContent: 'center',
//   },

//   phoneRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   phoneText: {
//     color: '#fff',
//     fontSize: 22,
//     fontWeight: '600',
//     textShadowRadius: 10,
//   },

//   divider: {
//     width: 1,
//     height: 30,
//     backgroundColor: 'rgba(255,255,255,0.4)',
//     marginHorizontal: 15,
//   },

//   otpRow: {
//     flexDirection: 'row',
//     gap: 10,
//   },

//   otpBox: {
//     width: 60,
//     height: 70,
//     borderRadius: 18,
//   },

//   otpText: {
//     color: '#fff',
//     fontSize: 22,
//     fontWeight: '600',
//     textShadowRadius: 8,
//   },

//   timer: {
//     color: '#fff',
//     fontSize: 22,
//     marginTop: 10,
//   },
// });
