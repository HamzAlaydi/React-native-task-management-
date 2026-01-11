/**
 * ParticleBackground Component
 * Displays animated particle background effect
 * Single Responsibility: Visual background animation only
 */
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { SCREEN_DIMENSIONS, PARTICLE_CONFIG, COLORS } from '../../constants/config';

const ParticleBackground = () => {
  const particles = useRef(
    Array.from({ length: PARTICLE_CONFIG.COUNT }, (_, i) => {
      const size =
        Math.random() * (PARTICLE_CONFIG.MAX_SIZE - PARTICLE_CONFIG.MIN_SIZE) +
        PARTICLE_CONFIG.MIN_SIZE;
      const startX = Math.random() * SCREEN_DIMENSIONS.width;
      const startY = Math.random() * SCREEN_DIMENSIONS.height;
      return {
        id: i,
        translateX: new Animated.Value(0),
        translateY: new Animated.Value(0),
        opacity: new Animated.Value(
          Math.random() * (PARTICLE_CONFIG.MAX_OPACITY - PARTICLE_CONFIG.MIN_OPACITY) +
            PARTICLE_CONFIG.MIN_OPACITY
        ),
        scale: new Animated.Value(1),
        size,
        startX,
        startY,
        duration:
          Math.random() *
            (PARTICLE_CONFIG.MAX_DURATION - PARTICLE_CONFIG.MIN_DURATION) +
          PARTICLE_CONFIG.MIN_DURATION,
        delay:
          Math.random() * (PARTICLE_CONFIG.MAX_DELAY - PARTICLE_CONFIG.MIN_DELAY) +
          PARTICLE_CONFIG.MIN_DELAY,
      };
    })
  ).current;

  useEffect(() => {
    particles.forEach((particle) => {
      // Animate X position (relative movement)
      const animateX = () => {
        const movementRange = SCREEN_DIMENSIONS.width * 0.5;
        const toValue = (Math.random() - 0.5) * movementRange;
        Animated.timing(particle.translateX, {
          toValue,
          duration: particle.duration,
          useNativeDriver: true,
        }).start(() => {
          animateX();
        });
      };

      // Animate Y position (relative movement)
      const animateY = () => {
        const movementRange = SCREEN_DIMENSIONS.height * 0.5;
        const toValue = (Math.random() - 0.5) * movementRange;
        Animated.timing(particle.translateY, {
          toValue,
          duration: particle.duration * 0.8,
          useNativeDriver: true,
        }).start(() => {
          animateY();
        });
      };

      // Animate opacity
      const animateOpacity = () => {
        Animated.sequence([
          Animated.timing(particle.opacity, {
            toValue:
              Math.random() * (PARTICLE_CONFIG.MAX_OPACITY - PARTICLE_CONFIG.MIN_OPACITY) +
              PARTICLE_CONFIG.MIN_OPACITY + 0.1,
            duration: particle.duration,
            useNativeDriver: true,
          }),
          Animated.timing(particle.opacity, {
            toValue:
              Math.random() * (PARTICLE_CONFIG.MIN_OPACITY - 0.05) +
              PARTICLE_CONFIG.MIN_OPACITY,
            duration: particle.duration,
            useNativeDriver: true,
          }),
        ]).start(() => animateOpacity());
      };

      // Animate scale
      const animateScale = () => {
        Animated.sequence([
          Animated.timing(particle.scale, {
            toValue: 1.2,
            duration: particle.duration,
            useNativeDriver: true,
          }),
          Animated.timing(particle.scale, {
            toValue: 0.9,
            duration: particle.duration,
            useNativeDriver: true,
          }),
        ]).start(() => animateScale());
      };

      setTimeout(() => {
        animateX();
        animateY();
        animateOpacity();
        animateScale();
      }, particle.delay);
    });
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((particle) => (
        <Animated.View
          key={particle.id}
          style={[
            styles.particle,
            {
              width: particle.size,
              height: particle.size,
              borderRadius: particle.size / 2,
              left: particle.startX,
              top: particle.startY,
              transform: [
                { translateX: particle.translateX },
                { translateY: particle.translateY },
                { scale: particle.scale },
              ],
              opacity: particle.opacity,
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  particle: {
    position: 'absolute',
    backgroundColor: COLORS.PARTICLE,
  },
});

export default ParticleBackground;

