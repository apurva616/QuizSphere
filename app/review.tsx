import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, ScrollView, Pressable, useColorScheme } from "react-native";
import { router } from "expo-router";
import { Colors } from "../constants/colors";

export default function Review() {
  const { answers } = useLocalSearchParams();

  const scheme = useColorScheme();
  const theme = scheme === "dark" ? Colors.dark : Colors.light;

  const parsedAnswers = answers
    ? JSON.parse(answers.toString())
    : [];

  const mistakes = parsedAnswers.filter(
    (item: any) => item.selected !== item.correct
  );

  return (
    <ScrollView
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
        📋 Review Mistakes
      </Text>

      {mistakes.length === 0 ? (
        <Text
          style={[
            styles.perfect,
            { color: theme.success },
          ]}
        >
          🎉 Perfect Score! No mistakes.
        </Text>
      ) : (
        mistakes.map((item: any, index: number) => (
          <View
            key={index}
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.question,
                { color: theme.text },
              ]}
            >
              {item.question}
            </Text>

            <Text style={[styles.wrong, { color: theme.error }]}>
              ❌ Your Answer
            </Text>

            <Text style={[styles.answer, { color: theme.text }]}>
              {item.selected}
            </Text>

            <Text style={[styles.correct, { color: theme.success }]}>
              ✅ Correct Answer
            </Text>

            <Text style={[styles.answer, { color: theme.text }]}>
              {item.correct}
            </Text>
          </View>
        ))
      )}

      <Pressable
        style={[
          styles.button,
          { backgroundColor: theme.primary },
        ]}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Back</Text>
      </Pressable>
    </ScrollView>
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
    textAlign: "center",
    marginTop: 50,
    marginBottom: 30,
  },

  perfect: {
    textAlign: "center",
    fontSize: 22,
    fontFamily: "Poppins_600SemiBold",
  },

  card: {
    borderWidth: 2,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
  },

  question: {
    fontSize: 18,
    fontFamily: "Poppins_700Bold",
    marginBottom: 12,
  },

  wrong: {
    fontFamily: "Poppins_600SemiBold",
  },

  correct: {
    fontFamily: "Poppins_600SemiBold",
    marginTop: 10,
  },

  answer: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
    marginTop: 4,
  },

  button: {
    padding: 18,
    borderRadius: 18,
    marginVertical: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
  },
});