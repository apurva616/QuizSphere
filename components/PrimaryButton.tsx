import { Pressable, Text, StyleSheet, useColorScheme } from "react-native";
import { Colors } from "../constants/colors";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
};

export default function PrimaryButton({
  title,
  onPress,
}: PrimaryButtonProps) {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? Colors.dark : Colors.light;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: theme.primary,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: "#FFFFFF",
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  text: {
  fontSize: 18,
  fontFamily: "Poppins_700Bold",
  },
});