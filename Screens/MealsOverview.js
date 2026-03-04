import React from "react";
import Mealitem from "../Components/Mealitem";
import { MEALS } from "../data/Dummy-Data";
import { View, Text, StyleSheet, FlatList } from "react-native";

function MealsOverview({ route, navigation }) {
  const catid = route.params.categoryId;

  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catid) >= 0;
  });

  function renderMealItem(itemData) {
    function pressHandler() {
      navigation.navigate("MealDetail", {
        mealId: itemData.item.id,
      });
    }

    function buyHandler() {
      alert(`Buy pressed for ${itemData.item.title}`);
    }

    function sellHandler() {
      alert(`Sell pressed for ${itemData.item.title}`);
    }

    return (
      <Mealitem
        title={itemData.item.title}
        imageUrl={itemData.item.imageUrl}
        ingredients={itemData.item.ingredients}
        onPress={pressHandler}
        onBuy={buyHandler}
        onSell={sellHandler}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  );
}

export default MealsOverview;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});