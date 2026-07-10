import { useLocalSearchParams, router } from "expo-router";
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  useColorScheme,
} from "react-native";

import { Colors } from "../constants/colors";

export default function Result() {
  const { score, total, category, answers } = useLocalSearchParams();

  const scheme = useColorScheme();
  const theme = scheme === "dark" ? Colors.dark : Colors.light;

  const scoreNumber = Number(score);
  const totalNumber = Number(total);
  const accuracy = Math.round((scoreNumber / totalNumber) * 100);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: theme.text }]}>
        🏆 Quiz Completed!
      </Text>

      <Text style={[styles.score, { color: theme.primary }]}>
        Score: {score} / {total}
      </Text>

      {accuracy === 100 && (
        <Text
          style={[
            styles.perfect,
            {
              color: theme.success,
            },
          ]}
        >
          🎉 PERFECT SCORE!
        </Text>
      )}

      <View style={styles.statsContainer}>
        <View
          style={[
            styles.statCard,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.statTitle,
              { color: theme.secondaryText },
            ]}
          >
            Accuracy
          </Text>

          <Text
            style={[
              styles.statValue,
              { color: theme.primary },
            ]}
          >
            {accuracy}%
          </Text>
        </View>

        <View
          style={[
            styles.statCard,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.statTitle,
              { color: theme.secondaryText },
            ]}
          >
            Correct
          </Text>

          <Text
            style={[
              styles.statValue,
              { color: theme.success },
            ]}
          >
            {score}
          </Text>
        </View>

        <View
          style={[
            styles.statCard,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.statTitle,
              { color: theme.secondaryText },
            ]}
          >
            Wrong
          </Text>

          <Text
            style={[
              styles.statValue,
              { color: theme.error },
            ]}
          >
            {totalNumber - scoreNumber}
          </Text>
        </View>
      </View>

      {accuracy < 100 && (
        <Pressable
          style={[
            styles.button,
            {
              backgroundColor: theme.primary,
            },
          ]}
          onPress={() =>
            router.push({
              pathname: "/review",
              params: {
                answers: answers?.toString(),
              },
            })
          }
        >
          <Text style={styles.buttonText}>Review Mistakes</Text>
        </Pressable>
      )}

      <Pressable
        style={[
          styles.button,
          {
            backgroundColor: theme.primary,
          },
        ]}
        onPress={() => {
          router.dismissAll();
          router.push({
            pathname: "/quiz",
            params: {
              category: category?.toString(),
            },
          });
        }}
      >
        <Text style={styles.buttonText}>Play Again</Text>
      </Pressable>

      <Pressable
        style={[
          styles.button,
          {
            backgroundColor: theme.primary,
          },
        ]}
        onPress={() => {
          router.dismissAll();
          router.replace("/");
        }}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },

  title: {
    fontSize: 30,
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    marginBottom: 15,
  },

  score: {
    fontSize: 26,
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    marginBottom: 15,
  },

  perfect: {
    fontSize: 22,
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    marginBottom: 25,
  },

  statsContainer: {
    marginBottom: 30,
  },

  statCard: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  statTitle: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },

  statValue: {
    fontSize: 28,
    fontFamily: "Poppins_700Bold",
    marginTop: 8,
  },

  button: {
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
  },
});