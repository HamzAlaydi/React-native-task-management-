/**
 * TaskList Component
 * Renders list of tasks using FlatList
 * Single Responsibility: Display and manage task list rendering
 */
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import TaskItem from '../TaskItem';
import { SPACING } from '../../constants/config';

/**
 * TaskList Component
 * @param {Array} tasks - Array of task objects
 * @param {Function} onToggleTask - Callback when task is toggled
 * @param {Function} onDeleteTask - Callback when task is deleted
 */
const TaskList = ({ tasks, onToggleTask, onDeleteTask }) => {
  const renderItem = ({ item }) => (
    <TaskItem
      task={item}
      onToggle={onToggleTask}
      onDelete={onDeleteTask}
    />
  );

  return (
    <FlatList
      data={tasks}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={styles.list}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.XXL,
    paddingBottom: SPACING.XXL,
  },
});

export default TaskList;

