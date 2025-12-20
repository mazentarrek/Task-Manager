import React from 'react';
import logo from '@/assets/images/chapter-one-logo.png';
import { Image, View, Text, StyleSheet } from 'react-native';

export default function AppHeader() {
  return (
    <View style={styles.headerContainer}>
      {/*Chapter One Logo Icon*/}
      <View style={styles.iconBox}>
        <Image source = {logo} style={styles.iconImage}/>
      </View>

      {/* Text Container */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Task Manager</Text>
        <Text style={styles.subtitle}>Chapter One</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
    marginHorizontal: '5%'
  },
  iconBox: {
    width: 60,
    height: 80,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconImage: {
  width: '70%',
  height: '70%',
  resizeMode: 'contain', 
  borderRadius: 8, 
},
  textContainer: {
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 2,
  },
});