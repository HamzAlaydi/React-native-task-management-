/**
 * EmptyState Component
 * Displayed when there are no tasks
 * Single Responsibility: Display empty state message
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../constants/config';

const EmptyState = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✨</Text>
      <Text style={styles.title}>No tasks yet!</Text>
      <Text style={styles.subtitle}>Add a task to get started</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    zIndex: 1,
  },
  icon: {
    fontSize: 64,
    marginBottom: SPACING.LG,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.TEXT.PRIMARY,
    marginBottom: SPACING.SM,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.TEXT.SECONDARY,
    fontWeight: '400',
  },
});

export default EmptyState;

