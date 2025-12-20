import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

// Props interface for the TaskInput component
interface TaskInputProps {
  // Current array of tasks
  taskitemsarray: { id: string; title: string; completed: boolean }[];

  // Setter function to update the task array in the parent component
  taskitemsarraysetter: React.Dispatch<
    React.SetStateAction<{ id: string; title: string; completed: boolean }[]>
  >;
}

export default function TaskInput({
  taskitemsarray = [],               // default to empty array if not provided
  taskitemsarraysetter
}: TaskInputProps) {

  // Local state to hold the text entered in the input field
  const [taskText, setTaskText] = useState('');

  // Function to handle adding a new task
  const handleAddTask = () => {
    // Prevent adding empty or whitespace-only tasks
    if (!taskText.trim()) return;

    // Create a new task object
    const newTask = {
      id: Date.now().toString(),      // simple unique id based on timestamp
      title: taskText.trim(),         // task title without extra spaces
      completed: false               // new tasks start as not completed
    };

    // Update the task list by prepending the new task
    taskitemsarraysetter(prev => [newTask, ...prev]);

    // Clear the input field after adding
    setTaskText('');
  };

  return (
    <View style={styles.cardContainer}>
      {/* Input field for entering task description */}
      <TextInput
        style={styles.input}
        placeholder="Enter task description..."
        placeholderTextColor="#9CA3AF"
        value={taskText}
        onChangeText={setTaskText}   // update state as user types
      />

      {/* Button to add the task */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleAddTask}      // call handler on press
        activeOpacity={0.7}
      >
        <Text style={styles.buttonLabel}>Add Task</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles for the component
const styles = StyleSheet.create({
  // Card container styling
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: '10%',
    marginTop: 20,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Shadow for Android
    elevation: 4,
  },

  // Text input styling
  input: {
    height: 50,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },

  // Add button styling
  button: {
    backgroundColor: '#EF2C1A',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
  },

  // Button text styling
  buttonLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
});
