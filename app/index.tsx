import { router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  Image,
} from "react-native";

import PrimaryButton from "../components/PrimaryButton";
import { Colors } from "../constants/colors";

export default function HomeScreen() {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? Colors.dark : Colors.light;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <Image
        source={require("../assets/branding/logo.png")}
        style={styles.logo}
      />

      <Text
        style={[
          styles.title,
          {
            color: theme.text,
          },
        ]}
      >
        QuizSphere
      </Text>

      <Text
        style={[
          styles.tagline,
          {
            color: theme.secondaryText,
          },
        ]}
      >
        Learn • Play • Improve
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color: theme.secondaryText,
          },
        ]}
      >
        Challenge yourself with quizzes across multiple categories and improve your knowledge every day.
      </Text>

      {/* Feature Card */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.featureCard,
          },
        ]}
      >
        <Text
          style={[
            styles.cardText,
            {
              color: theme.primary,
            },
          ]}
        >
          📚 6 Categories
        </Text>

        <Text
          style={[
            styles.cardText,
            {
              color: theme.primary,
            },
          ]}
        >
          📝 60+ Questions
        </Text>

        <Text
          style={[
            styles.cardText,
            {
              color: theme.primary,
            },
          ]}
        >
          🏆 Instant Scoring
        </Text>
      </View>

      {/* Start Button */}
      <PrimaryButton
        title="Start Quiz"
        onPress={() => router.push("/categories")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
  },

  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 15,
    resizeMode: "contain",
  },

  title: {
    fontSize: 38,
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
  },

  tagline: {
    fontSize: 18,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 25,
  },

  subtitle: {
    fontSize: 17,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 35,
  },

  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 40,
  },

  cardText: {
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
    color: "#FFFFFF",
    marginVertical: 8,
  },
});