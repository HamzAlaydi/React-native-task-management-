/**
 * Task Utilities
 * Pure functions for task-related operations
 */

/**
 * Filters tasks by completion status
 * @param {Array} tasks - Array of tasks
 * @param {boolean} completed - Completion status to filter by
 * @returns {Array} Filtered array of tasks
 */
export const filterTasksByStatus = (tasks, completed) => {
  return tasks.filter((task) => task.completed === completed);
};

/**
 * Gets count of incomplete tasks
 * @param {Array} tasks - Array of tasks
 * @returns {number} Count of incomplete tasks
 */
export const getIncompleteTaskCount = (tasks) => {
  return filterTasksByStatus(tasks, false).length;
};

/**
 * Validates task description
 * @param {string} description - Task description to validate
 * @returns {boolean} True if valid, false otherwise
 */
export const isValidTaskDescription = (description) => {
  return description && description.trim().length > 0;
};

