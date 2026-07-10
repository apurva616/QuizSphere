import { questions } from "../data/questions";
import { useLocalSearchParams, router } from "expo-router";
import { useMemo, useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useColorScheme,
  Animated,
} from "react-native";
import { Colors } from "../constants/colors";

function shuffle(array: any[]) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export default function Quiz() {
  const { category, reset } = useLocalSearchParams();
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? Colors.dark : Colors.light;

  const categoryQuestions = useMemo(() => {
  const filteredQuestions = questions.filter(
    (q) => q.category === category
  );

  return shuffle(filteredQuestions);
  }, [category]);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<
  {
    question: string;
    selected: string;
    correct: string;
  }[]
  >([]);

  const currentQuiz = categoryQuestions[currentQuestion];
  const progress =
  ((currentQuestion + 1) / categoryQuestions.length) * 100;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
  Animated.timing(progressAnim, {
    toValue: progress,
    duration: 400,
    useNativeDriver: false,
  }).start();
  }, [progress]);

  function handleAnswer(option: string) {
  setSelectedAnswer(option);

  const isCorrect = option === currentQuiz.answer;
  setUserAnswers((prev) => [
  ...prev,
    {
      question: currentQuiz.question,
      selected: option,
      correct: currentQuiz.answer,
    },
  ]);

  if (isCorrect) {
    setScore((prev) => prev + 1);
  }

  setTimeout(() => {
    setSelectedAnswer(null);

    if (currentQuestion < categoryQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      const finalScore = score + (isCorrect ? 1 : 0);

      router.replace({
        pathname: "/result",
        params: {
          score: finalScore.toString(),
          total: categoryQuestions.length.toString(),
          category: category?.toString(),
          answers: JSON.stringify([
            ...userAnswers,
            {
              question: currentQuiz.question,
              selected: option,
              correct: currentQuiz.answer,
            },
          ]),
        },
      });
    }
  }, 1000);
  }
  if (!currentQuiz) {
  return (
    <View style={styles.container}>
      <Text>No questions available.</Text>
    </View>
  );
  }
  const shuffledOptions = useMemo(() => {
  return shuffle(currentQuiz.options);
  }, [currentQuiz]);

  return (
  <View style={[styles.container,
    {
      backgroundColor: theme.background,
    },
  ]}>

    <Text style={[styles.progress,
      {
        color: theme.secondaryText,
      },
    ]}>
      Question {currentQuestion + 1} of {categoryQuestions.length}
    </Text>
    <View
      style={[
        styles.progressBarBackground,
        {
          backgroundColor: theme.progressBackground,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.progressBarFill,
          {
            width: progressAnim.interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            }),
            backgroundColor: theme.primary,
          },
        ]}
      />
    </View>

    <Text style={[styles.category,
      {
        color: theme.primary,
      },
    ]}>
      {category}
    </Text>

    <Text style={[styles.question,
      {
        color: theme.text,
      },
    ]}>
      {currentQuiz.question}
    </Text>

    {shuffledOptions.map((option) => (
        <Pressable
          key={option}
          disabled={selectedAnswer !== null}
          style={[styles.option,
            {
              backgroundColor:
              selectedAnswer === option
                ? option === currentQuiz.answer
                  ? theme.success
                  : theme.error
                : option === currentQuiz.answer && selectedAnswer
                ? theme.success
                : theme.card,

              borderColor:
                selectedAnswer === option
                  ? "transparent"
                  : theme.primary,
            },
          ]}
          onPress={() => handleAnswer(option)}
        >
          <Text style={[styles.optionText,
            {
              color: theme.text,
            },
          ]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  padding: 20,
  justifyContent: "center",
  backgroundColor: "#F8FAFC",
  },

  progress: {
  fontSize: 16,
  fontFamily: "Poppins_400Regular",
  textAlign: "center",
  marginBottom: 12,
  },

  category: {
  fontSize: 22,
  fontFamily: "Poppins_700Bold",
  color: "#007AFF",
  textAlign: "center",
  marginBottom: 20,
  },

  question: {
  fontSize: 28,
  fontFamily: "Poppins_700Bold",
  textAlign: "center",
  marginBottom: 30,
  color: "#222",
  },

  option: {
  padding: 18,
  borderRadius: 18,
  marginBottom: 15,
  borderWidth: 2,
  elevation: 3,
  },

  optionText: {
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
    textAlign: "center",
  },
  progressBarBackground: {
  height: 10,
  borderRadius: 10,
  overflow: "hidden",
  marginBottom: 25,
  },

  progressBarFill: {
    height: "100%",
    borderRadius: 10,
  },
});