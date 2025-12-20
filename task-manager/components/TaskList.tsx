import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import TaskItem from './TaskItem';

// Props interface for TaskList component
interface TaskListProps {
  // Array of task objects passed from parent
  taskitemsarray: { id: string; title: string; completed: boolean }[];

  // Setter to update the task list state in parent
  taskitemsarraysetter: React.Dispatch<
    React.SetStateAction<{ id: string; title: string; completed: boolean }[]>
  >;
}

export default function TaskList({
  taskitemsarray = [],              // default to empty array
  taskitemsarraysetter
}: TaskListProps) {

  // Function to remove a task from the list by id
  const handleDelete = (id: string) => {
    taskitemsarraysetter(prevList =>
      prevList.filter(task => task.id !== id) // keep all except deleted task
    );
  };

  // Function to toggle the "completed" state of a task
  const toggleComplete = (id: string) => {
    taskitemsarraysetter(prev =>
      prev.map(task =>
        // If it's the selected task, flip its completed flag
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    // Scrollable container for the list of tasks
    <ScrollView style={styles.container}>
      {taskitemsarray.map(item => (
        // Render a TaskItem for each task in the array
        <TaskItem
          key={item.id}                 // unique key for React rendering
          taskTitle={item.title}        // task text
          completed={item.completed}   // completion status
          onToggle={() => toggleComplete(item.id)} // toggle handler
          onDelete={() => handleDelete(item.id)}   // delete handler
        />
      ))}
    </ScrollView>
  );
}

// Styles for the task list container
const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    paddingHorizontal: 20,
    marginTop: 20,
  },
});
