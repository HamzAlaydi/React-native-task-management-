/**
 * Storage Service
 * Handles all AsyncStorage operations following Repository Pattern
 * Provides abstraction layer for data persistence
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';

class StorageService {
  /**
   * Retrieves tasks from storage
   * @returns {Promise<Array>} Array of task objects
   */
  async getTasks() {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEYS.TASKS);
      return storedData ? JSON.parse(storedData) : [];
    } catch (error) {
      console.error('[StorageService] Error getting tasks:', error);
      throw new Error('Failed to retrieve tasks from storage');
    }
  }

  /**
   * Saves tasks to storage
   * @param {Array} tasks - Array of task objects to save
   * @returns {Promise<void>}
   */
  async saveTasks(tasks) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (error) {
      console.error('[StorageService] Error saving tasks:', error);
      throw new Error('Failed to save tasks to storage');
    }
  }

  /**
   * Clears all tasks from storage
   * @returns {Promise<void>}
   */
  async clearTasks() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TASKS);
    } catch (error) {
      console.error('[StorageService] Error clearing tasks:', error);
      throw new Error('Failed to clear tasks from storage');
    }
  }
}

// Export singleton instance
export default new StorageService();

