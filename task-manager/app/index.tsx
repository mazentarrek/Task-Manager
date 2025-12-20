import AppHeader from '@/components/AppHeader';
import TaskInput from '@/components/TaskInput';
import TaskList from '@/components/TaskList';
import TaskStats from '@/components/TaskStats';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

export default function TaskManagerScreen() {
  const [taskitemslist, settaskitemslist] = useState([
  { id: '1', title: 'Finish Jira Tasks', completed: false },
  { id: '2', title: 'Finish React Native project', completed: false },
  { id: '3', title: 'Check emails', completed: false },
])

  return (
    <View style={styles.container}>
      <AppHeader/>
      <TaskInput taskitemsarray = {taskitemslist} taskitemsarraysetter = {settaskitemslist}/>
      <TaskStats taskitemsarray = {taskitemslist}/>
      <TaskList taskitemsarray = {taskitemslist} taskitemsarraysetter = {settaskitemslist} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                  
    justifyContent: 'center', 
    alignItems: 'stretch',   
    backgroundColor: 'white'
  },
});
