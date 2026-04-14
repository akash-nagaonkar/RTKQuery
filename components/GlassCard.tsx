import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  children?: React.ReactNode;
  style?: ViewStyle;
}

const GlassCard: React.FC<Props> = ({ children, style }) => {
  return (
    <View style={[styles.wrapper, style]}>
      <BlurView
        blurType="light"
        blurAmount={2}
        reducedTransparencyFallbackColor="rgba(255,255,255,0.05)"
        style={StyleSheet.absoluteFill}
      />

      <LinearGradient
        colors={['rgba(255,255,255,0.02)', 'rgba(255,255,255,0.01)']}
        style={StyleSheet.absoluteFill}
      />

      <LinearGradient
        colors={['rgba(255,255,255,0.5)', 'transparent']}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 0 }}
        style={styles.topEdge}
      />

      <LinearGradient
        colors={['rgba(255,255,255,0.35)', 'transparent']}
        start={{ x: 0, y: 0.2 }}
        end={{ x: 0, y: 0.8 }}
        style={styles.leftEdge}
      />

      <LinearGradient
        colors={['transparent', 'rgba(255,255,255,0.25)']}
        start={{ x: 0.2, y: 1 }}
        end={{ x: 0.8, y: 1 }}
        style={styles.bottomEdge}
      />

      <LinearGradient
        colors={['transparent', 'rgba(255,255,255,0.2)']}
        start={{ x: 1, y: 0.2 }}
        end={{ x: 1, y: 0.8 }}
        style={styles.rightEdge}
      />

      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default GlassCard;

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255, 0.6)',
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 20,
  },

  topEdge: {
    position: 'absolute',
    top: 0,
    height: 1,
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  leftEdge: {
    position: 'absolute',
    left: 0,
    width: 1,
    height: '100%',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },

  bottomEdge: {
    position: 'absolute',
    bottom: 0,
    height: 1,
    width: '100%',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  rightEdge: {
    position: 'absolute',
    right: 0,
    width: 1,
    height: '100%',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
