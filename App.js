/**
 * App Component (Container)
 * Main application container that orchestrates all components
 * Follows Container/Presenter Pattern - handles only composition and wiring
 */
import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useTasks } from './src/hooks/useTasks';
import { useTaskInput } from './src/hooks/useTaskInput';
import ParticleBackground from './src/components/ParticleBackground';
import Header from './src/components/Header';
import TaskInput from './src/components/TaskInput';
import TaskList from './src/components/TaskList';
import EmptyState from './src/components/EmptyState';
import { COLORS } from './src/constants/config';

const App = () => {
  // Business logic hooks
  const { tasks, addTask, toggleTask, deleteTask, stats } = useTasks();
  const { inputValue, handleChange, handleSubmit, isEmpty } = useTaskInput(
    addTask
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Background Layer */}
      <View style={styles.background}>
        <View style={styles.gradientOverlay} />
        <ParticleBackground />
      </View>

      {/* Content Layer */}
      <Header remainingCount={stats.incomplete} />
      <TaskInput
        value={inputValue}
        onChange={handleChange}
        onSubmit={handleSubmit}
        disabled={isEmpty}
      />

      {/* Task List or Empty State */}
      {tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <TaskList
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.BACKGROUND.PRIMARY,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.BACKGROUND.OVERLAY,
  },
});

export default App;
