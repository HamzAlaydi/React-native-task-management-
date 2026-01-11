/**
 * Task Model
 * Represents a single task entity in the application
 */
class Task {
  /**
   * Creates a new Task instance
   * @param {string} id - Unique identifier
   * @param {string} description - Task description
   * @param {boolean} completed - Completion status
   */
  constructor(id, description, completed = false) {
    this.id = id;
    this.description = description;
    this.completed = completed;
  }

  /**
   * Creates a Task from a plain object
   * @param {Object} data - Plain object with task data
   * @returns {Task} Task instance
   */
  static fromJSON(data) {
    return new Task(data.id, data.description, data.completed);
  }

  /**
   * Converts Task to plain object
   * @returns {Object} Plain object representation
   */
  toJSON() {
    return {
      id: this.id,
      description: this.description,
      completed: this.completed,
    };
  }

  /**
   * Creates a new Task with updated completion status
   * @param {boolean} completed - New completion status
   * @returns {Task} New Task instance with updated status
   */
  toggleCompletion() {
    return new Task(this.id, this.description, !this.completed);
  }

  /**
   * Creates a new Task from user input
   * @param {string} description - Task description
   * @returns {Task} New Task instance
   */
  static create(description) {
    const id = Date.now().toString();
    return new Task(id, description.trim(), false);
  }
}

export { Task };
export default Task;

