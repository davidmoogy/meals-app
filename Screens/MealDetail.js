import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
  Animated,
} from 'react-native';
import { MEALS } from '../data/Dummy-Data';

function MealDetail({ route }) {
  const mealId = route.params.mealId;
  const selectedMeal = MEALS.find((m) => m.id === mealId);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  if (!selectedMeal) {
    return (
      <View style={styles.centered}>
        <Text>Meal not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Animated.Image
        source={{ uri: selectedMeal.imageUrl }}
        style={[styles.image, { opacity: fadeAnim }]}
      />
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{selectedMeal.title}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {selectedMeal.ingredients.map((ing, index) => (
          <Text key={index} style={styles.ingredient}>
            {ing}
          </Text>
        ))}
      </View>
      <View style={styles.buttonsContainer}>
        <Pressable
          onPress={() => alert('Buy pressed!')}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Buy</Text>
        </Pressable>
        <Pressable
          onPress={() => alert('Sell pressed!')}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Sell</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

export default MealDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
  },
  titleContainer: {
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  section: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  ingredient: {
    fontSize: 16,
    marginVertical: 2,
    paddingLeft: 8,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 24,
  },
  button: {
    backgroundColor: '#4e0329',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 3,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});