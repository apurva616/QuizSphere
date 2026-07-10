import { View, Text, StyleSheet, Pressable, useColorScheme } from "react-native";
import { router } from "expo-router";
import { Colors } from "../constants/colors";

const categories = [
  { name: "Science", icon: "🧪" },
  { name: "History", icon: "📜" },
  { name: "Management", icon: "💼" },
  { name: "Technology", icon: "💻" },
  { name: "Sports", icon: "⚽" },
  { name: "General Knowledge", icon: "🌍" },
];

export default function Categories() {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? Colors.dark : Colors.light;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: theme.text },
        ]}
      >
        Choose a Category
      </Text>

      {categories.map((item) => (
        <Pressable
          key={item.name}
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.primary,
            },
          ]}
          onPress={() =>
            router.push({
              pathname: "/quiz",
              params: { category: item.name },
            })
          }
        >
          <Text style={styles.icon}>{item.icon}</Text>

          <Text
            style={[
              styles.cardText,
              { color: theme.text },
            ]}
          >
            {item.name}
          </Text>

          <Text
            style={[
              styles.arrow,
              { color: theme.primary },
            ]}
          >
            →
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontFamily: "Poppins_700Bold",
    marginTop: 40,
    marginBottom: 30,
    textAlign: "center",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },

  icon: {
    fontSize: 28,
    marginRight: 18,
  },

  cardText: {
    flex: 1,
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
  },

  arrow: {
    fontSize: 22,
    fontWeight: "bold",
  },
});