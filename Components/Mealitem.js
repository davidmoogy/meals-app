import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";

function Mealitem({ title, imageUrl, ingredients = [], onPress, onBuy, onSell }) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{title}</Text>
          </View>
        </View>
      </Pressable>
      {ingredients.length > 0 && (
        <View style={styles.ingredientsContainer}>
          {ingredients.slice(0, 3).map((ing, idx) => (
            <Text key={idx} style={styles.ingredientText}>
              {ing}
            </Text>
          ))}
        </View>
      )}
      {(onBuy || onSell) && (
        <View style={styles.actionsContainer}>
          {onBuy && (
            <Pressable
              onPress={onBuy}
              style={({ pressed }) => [
                styles.actionButton,
                pressed && styles.actionPressed,
              ]}
            >
              <Text style={styles.actionText}>Buy</Text>
            </Pressable>
          )}
          {onSell && (
            <Pressable
              onPress={onSell}
              style={({ pressed }) => [
                styles.actionButton,
                pressed && styles.actionPressed,
              ]}
            >
              <Text style={styles.actionText}>Sell</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

export default Mealitem;

const styles = StyleSheet.create({
  container: {
    margin: 12,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 4, 
    shadowColor: "black", 
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    overflow: "hidden", 
  },

  pressed: {
    opacity: 0.7,
  },

  image: {
    width: "100%",
    height: 200,
  },

  titleContainer: {
    padding: 12,
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  ingredientsContainer: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  ingredientText: {
    fontSize: 14,
    color: "#333",
  },

  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  actionButton: {
    backgroundColor: "#4e0329",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  actionPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  actionText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});