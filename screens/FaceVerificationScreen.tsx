/* eslint-disable react-native/no-inline-styles */
import Svg, { Circle } from 'react-native-svg';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CameraView } from '../components/CameraView';
import { FaceOverlay } from '../components/FaceOverlay';
import { Dimensions } from 'react-native';
import { Camera } from 'react-native-vision-camera';

const { width, height } = Dimensions.get('window');

const CIRCLE_SIZE = width * 0.75;
const RADIUS = CIRCLE_SIZE / 2;
const STROKE_WIDTH = 6;

export const ProgressRing = ({ progress = 0.6 }) => {
  const circumference = 2 * Math.PI * RADIUS;

  return (
    <Svg
      width={CIRCLE_SIZE}
      height={CIRCLE_SIZE}
      style={{
        position: 'absolute',
        top: height * 0.35 - RADIUS,
        left: width / 2 - RADIUS,
      }}
    >
      <Circle
        cx={RADIUS}
        cy={RADIUS}
        r={RADIUS}
        stroke="#00FF66"
        strokeWidth={STROKE_WIDTH}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        strokeLinecap="round"
        fill="transparent"
      />
    </Svg>
  );
};



export const FaceVerificationScreen = () => {
    useEffect(() => {
      (async () => {
        await Camera.requestCameraPermission();
      })();
    }, []);
  
    return (
      <View style={styles.container}>
        {/* Camera */}
        <CameraView />
  
        {/* Overlay */}
        <FaceOverlay />
  
        {/* Progress */}
        <ProgressRing progress={0.7} />
  
        {/* UI */}
        <View style={styles.content}>
          <Text style={styles.title}>Face ID Verification</Text>
  
          <Text style={styles.text}>
            • Match the pose shown{'\n'}
            • Use proper lighting{'\n'}
            • Keep face clearly visible{'\n'}
            • Avoid filters/sunglasses
          </Text>
        </View>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'black' },
  
    content: {
      position: 'absolute',
      bottom: 120,
      paddingHorizontal: 20,
    },
  
    title: {
      color: 'white',
      fontSize: 20,
      fontWeight: '600',
      textAlign: 'center',
      marginBottom: 16,
    },
  
    text: {
      color: '#ccc',
      fontSize: 14,
      lineHeight: 22,
    },
  });