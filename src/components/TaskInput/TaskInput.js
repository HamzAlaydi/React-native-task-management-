/**
 * TaskInput Component
 * Input field and add button for creating new tasks
 * Single Responsibility: Handle task input UI and submission
 */
import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants/config';

/**
 * TaskInput Component
 * @param {string} value - Current input value
 * @param {Function} onChange - Callback when input changes
 * @param {Function} onSubmit - Callback when form is submitted
 * @param {boolean} disabled - Whether the submit button is disabled
 */
const TaskInput = ({ value, onChange, onSubmit, disabled }) => {
  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          placeholderTextColor="rgba(255, 255, 255, 0.5)"
          value={value}
          onChangeText={onChange}
          onSubmitEditing={onSubmit}
          returnKeyType="done"
        />
      </View>
      <TouchableOpacity
        style={[styles.button, disabled && styles.buttonDisabled]}
        onPress={onSubmit}
        disabled={disabled}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.XXL,
    paddingBottom: SPACING.XL,
    gap: SPACING.MD,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: COLORS.GLASS.BACKGROUND,
    borderRadius: BORDER_RADIUS.LG,
    borderWidth: 1,
    borderColor: COLORS.GLASS.BORDER,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    height: 56,
    paddingHorizontal: SPACING.XL,
    fontSize: 16,
    color: COLORS.TEXT.PRIMARY,
    fontWeight: '500',
  },
  button: {
    width: 56,
    height: 56,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: BORDER_RADIUS.LG,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    fontSize: 32,
    color: COLORS.TEXT.PRIMARY,
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default TaskInput;

