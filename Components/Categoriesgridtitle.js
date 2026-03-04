import { View, Pressable, Text, StyleSheet } from "react-native";

function Categoriesgridtitle({ title, color, onPress }) {
  return (
    <View style={styles.griditem}>
      <Pressable
        style={styles.Button}
        android_ripple={{ color: "#ccc" }} 
        onPress={onPress}
      >
        <View style={[styles.innercontainer, { backgroundColor: color }]}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default Categoriesgridtitle;

const styles = StyleSheet.create({
  griditem: {
    flex: 1,
    margin: 16,
    height: 150,
    borderRadius: 8,
    elevation: 4,
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    backgroundColor: "white",
    overflow: "hidden", // ✅ needed for ripple to stay inside corners
  },
  Button: {
    flex: 1,
  },
  innercontainer: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});