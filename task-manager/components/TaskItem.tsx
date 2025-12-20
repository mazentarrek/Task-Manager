import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Props interface for a single task item
interface TaskItemProps {
  taskTitle: string;   // Text of the task
  completed: boolean; // Whether the task is completed or not
  onToggle: () => void; // Function to toggle completion
  onDelete: () => void; // Function to delete the task
}

export default function TaskItem({
  taskTitle,
  completed,
  onToggle,
  onDelete
}: TaskItemProps) {
  return (
    // Main container for the task item
    <View style={[styles.itemContainer, completed && styles.completedItem]}>
      
      {/* Checkbox to toggle task completion */}
      <TouchableOpacity
        style={[styles.checkbox, completed && styles.completedCheckbox]}
        onPress={onToggle}
      >
        {/* Show checkmark only if task is completed */}
        {completed && <Ionicons name="checkmark" size={16} color="white" />}
      </TouchableOpacity>

      {/* Task text */}
      <Text style={[styles.taskText, completed && styles.completedText]}>
        {taskTitle}
      </Text>

      {/* Delete button */}
      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="close" size={20} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );
}

// Styles for the task item
const styles = StyleSheet.create({
  // Container for each task row
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 20,
    borderRadius: 12,
    backgroundColor: 'white',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android
    elevation: 3,
  },

  // Background when task is completed
  completedItem: {
    backgroundColor: '#F3F4F6',
  },

  // Base checkbox style
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#EF2C1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  // Task text style
  taskText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },

  // Task text style when completed
  completedText: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },

  // Checkbox background when completed
  completedCheckbox: {
    backgroundColor: '#EF2C1A',
  },
});
