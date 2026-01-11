/**
 * useTasks Hook
 * Custom hook for task management business logic
 * Follows Single Responsibility Principle - handles only task state and operations
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import StorageService from '../services/StorageService';
import Task from '../models/Task';
import { getIncompleteTaskCount } from '../utils/taskUtils';

/**
 * Custom hook for managing tasks
 * @returns {Object} Tasks state and operations
 */
export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const isInitialized = useRef(false);

  /**
   * Load tasks from storage on mount
   */
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const storedTasks = await StorageService.getTasks();
        const taskInstances = storedTasks.map((task) => Task.fromJSON(task));
        setTasks(taskInstances);
        isInitialized.current = true;
      } catch (err) {
        setError(err.message);
        console.error('[useTasks] Error loading tasks:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  /**
   * Save tasks to storage whenever tasks change (after initial load)
   */
  useEffect(() => {
    if (!isInitialized.current || isLoading) {
      return;
    }

    const saveTasks = async () => {
      try {
        const tasksData = tasks.map((task) => task.toJSON());
        await StorageService.saveTasks(tasksData);
      } catch (err) {
        setError(err.message);
        console.error('[useTasks] Error saving tasks:', err);
      }
    };

    saveTasks();
  }, [tasks, isLoading]);

  /**
   * Add a new task
   * @param {string} description - Task description
   */
  const addTask = useCallback((description) => {
    if (!description || !description.trim()) {
      return;
    }

    const newTask = Task.create(description);
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }, []);

  /**
   * Toggle task completion status
   * @param {string} taskId - Task ID to toggle
   */
  const toggleTask = useCallback((taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? task.toggleCompletion() : task
      )
    );
  }, []);

  /**
   * Delete a task
   * @param {string} taskId - Task ID to delete
   */
  const deleteTask = useCallback((taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }, []);

  /**
   * Get statistics
   */
  const stats = {
    total: tasks.length,
    incomplete: getIncompleteTaskCount(tasks),
    completed: tasks.length - getIncompleteTaskCount(tasks),
  };

  return {
    tasks,
    isLoading,
    error,
    addTask,
    toggleTask,
    deleteTask,
    stats,
  };
};

