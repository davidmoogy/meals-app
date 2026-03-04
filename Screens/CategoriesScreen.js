import React from "react";
import { FlatList } from "react-native";
import { CATEGORIES } from "../data/Dummy-Data";
import Categoriesgridtitle from "../Components/Categoriesgridtitle";

const numColumns = 2;

const CategoriesScreen = ({ navigation }) => {

  function renderCategoryItem(itemData) {

    function pressHandler() {
      navigation.navigate("MealsOverview", {
        categoryId: itemData.item.id
      });
    }

    return (
      <Categoriesgridtitle
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={pressHandler}
      />
    );
  }

  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryItem}
      numColumns={numColumns}
      style={{ backgroundColor: "black" }}
    />
  );
};

export default CategoriesScreen;