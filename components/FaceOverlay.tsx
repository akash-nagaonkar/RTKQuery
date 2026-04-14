import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Svg, { Defs, Mask, Rect, Circle } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

const CIRCLE_SIZE = width * 0.75;
const RADIUS = CIRCLE_SIZE / 2;
const CENTER_Y = height * 0.35;

export const FaceOverlay = () => {
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
      <Defs>
        <Mask id="mask">
          {/* White = visible */}
          <Rect width="100%" height="100%" fill="white" />

          {/* Black = hole */}
          <Circle cx={width / 2} cy={CENTER_Y} r={RADIUS} fill="black" />
        </Mask>
      </Defs>

      {/* Dark overlay with hole */}
      <Rect
        width="100%"
        height="100%"
        fill="rgba(0,0,0,0.65)"
        mask="url(#mask)"
      />
    </Svg>
  );
};
