import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Props interface for TaskStats component
interface TaskStatsProps {
  // Array of all tasks passed from parent
  taskitemsarray: { id: string; title: string; completed: boolean }[];
}

export default function TaskStats({
  taskitemsarray = [],               // default to empty array
}: TaskStatsProps) {

  // Count tasks that are not completed
  const activeCount = taskitemsarray.filter(task => !task.completed).length;

  // Count tasks that are completed
  const completedCount = taskitemsarray.filter(task => task.completed).length;

  return (
    // Container for the header row
    <View style={styles.headerRow}>
      {/* Section title */}
      <Text style={styles.listTitle}>Tasks</Text>

      {/* Status showing active vs completed counts */}
      <Text style={styles.statusText}>
        {activeCount} active, {completedCount} completed
      </Text>
    </View>
  );
}

// Styles for the TaskStats component
const styles = StyleSheet.create({
  // Row layout for title and stats
  headerRow: {
    flexDirection: 'row',
    marginHorizontal: '5%',
    gap: '45%',           // space between title and stats
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 30,
  },

  // "Tasks" title style
  listTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },

  // Active/completed text style
  statusText: {
    fontSize: 14,
    color: 'black',
  },
});
