/**
 * TaskItem Component
 * Displays a single task item with checkbox and delete button
 * Single Responsibility: Render and handle interactions for one task
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants/config';

/**
 * TaskItem Component
 * @param {Object} task - Task object
 * @param {Function} onToggle - Callback when task is toggled
 * @param {Function} onDelete - Callback when task is deleted
 */
const TaskItem = ({ task, onToggle, onDelete }) => {
  const handleDelete = () => {
    if (onDelete) {
      onDelete(task.id);
    }
  };

  const handleToggle = () => {
    if (onToggle) {
      onToggle(task.id);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.content}
        onPress={handleToggle}
        activeOpacity={0.8}
      >
        <View
          style={[
            styles.checkbox,
            task.completed && styles.checkboxCompleted,
          ]}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text
          style={[styles.text, task.completed && styles.textCompleted]}
          numberOfLines={2}
        >
          {task.description}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleDelete}
        style={styles.deleteButton}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.GLASS.BACKGROUND,
    borderRadius: BORDER_RADIUS.LG,
    marginBottom: SPACING.MD,
    padding: SPACING.LG,
    borderWidth: 1,
    borderColor: COLORS.GLASS.BORDER,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.SM,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: BORDER_RADIUS.SM,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginRight: SPACING.MD + 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  checkboxCompleted: {
    backgroundColor: COLORS.PRIMARY,
    borderColor: COLORS.PRIMARY,
  },
  checkmark: {
    color: COLORS.TEXT.PRIMARY,
    fontSize: 16,
    fontWeight: 'bold',
  },
  text: {
    flex: 1,
    fontSize: 16,
    color: COLORS.TEXT.PRIMARY,
    fontWeight: '500',
    lineHeight: 22,
  },
  textCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.TEXT.DISABLED,
  },
  deleteButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.SM,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  deleteButtonText: {
    fontSize: 20,
    color: COLORS.ERROR,
    fontWeight: '600',
    lineHeight: 20,
  },
});

export default TaskItem;

