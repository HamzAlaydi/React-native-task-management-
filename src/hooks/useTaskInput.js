/**
 * useTaskInput Hook
 * Custom hook for managing task input state
 * Single Responsibility - handles only input field state
 */
import { useState, useCallback } from 'react';
import { isValidTaskDescription } from '../utils/taskUtils';

/**
 * Custom hook for task input management
 * @returns {Object} Input state and handlers
 */
export const useTaskInput = (onSubmit) => {
  const [inputValue, setInputValue] = useState('');

  /**
   * Handles input text change
   * @param {string} text - New input value
   */
  const handleChange = useCallback((text) => {
    setInputValue(text);
  }, []);

  /**
   * Handles form submission
   */
  const handleSubmit = useCallback(() => {
    if (isValidTaskDescription(inputValue) && onSubmit) {
      onSubmit(inputValue);
      setInputValue('');
    }
  }, [inputValue, onSubmit]);

  /**
   * Clears the input
   */
  const clear = useCallback(() => {
    setInputValue('');
  }, []);

  return {
    inputValue,
    handleChange,
    handleSubmit,
    clear,
    isEmpty: !isValidTaskDescription(inputValue),
  };
};

