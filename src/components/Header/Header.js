/**
 * Header Component
 * App header with title and task statistics
 * Single Responsibility: Display header information
 */
import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { COLORS, SPACING } from '../../constants/config';

/**
 * Header Component
 * @param {number} remainingCount - Number of remaining tasks
 */
const Header = ({ remainingCount }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Tasks</Text>
      <View style={styles.counterContainer}>
        <Text style={styles.counterBadge}>{remainingCount}</Text>
        <Text style={styles.subtitle}>
          {remainingCount === 1 ? 'task' : 'tasks'} remaining
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: SPACING.XXL,
    paddingHorizontal: SPACING.XXL,
    zIndex: 1,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.TEXT.PRIMARY,
    marginBottom: SPACING.MD,
    letterSpacing: -1,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SM,
  },
  counterBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    color: COLORS.PRIMARY,
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.TEXT.SECONDARY,
    fontWeight: '500',
  },
});

export default Header;

