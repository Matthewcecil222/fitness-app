import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar } from 'react-native';
import WorkoutCard from '../components/WorkoutCard';
import workouts from '../data/workouts';

const WorkoutListScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderWorkout = ({ item }) => (
    <WorkoutCard
      image={item.image}
      title={item.title}
      duration={item.duration}
      calories={item.calories}
      category={item.category}
      isFavorite={!!favorites[item.id]}
      onToggleFavorite={() => toggleFavorite(item.id)}
      onPress={() => navigation.navigate('WorkoutDetails', { workout: item })}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, Fitness!</Text>
        <Text style={styles.subtitle}>Find Your Workout</Text>
      </View>
      <FlatList
        data={workouts}
        renderItem={renderWorkout}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: '#888899',
    fontSize: 16,
    marginTop: 4,
  },
  list: {
    paddingBottom: 20,
  },
});

export default WorkoutListScreen;
