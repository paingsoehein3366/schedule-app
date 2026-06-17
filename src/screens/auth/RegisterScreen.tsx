import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Switch,
  ScrollView,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons, FontAwesome } from "@expo/vector-icons";

import { register } from "../../services/auth.service";
import { useGoogleAuth } from "./google-auth.service";
import { useTheme } from "../../context/ThemeContext";
import { getFirebaseErrorMessage } from "../../constants";

export default function RegisterScreen({ navigation }: any) {
  const { colors, darkMode } = useTheme();
  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const { signIn } = useGoogleAuth();
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const handleRegister = async () => {
    try {
      if (!fullName.trim() || !email.trim() || !password.trim()) {
        Alert.alert("Validation", "Please fill all fields");

        return;
      }
      if (!isValidEmail(email)) {
        Alert.alert("Validation", "Please enter a valid email address");
        return;
      }

      if (password.length < 8) {
        Alert.alert("Validation", "Password must be at least 8 characters");

        return;
      }

      if (!acceptedTerms) {
        Alert.alert("Validation", "Please accept Terms & Privacy Policy");

        return;
      }

      await register(email, password, fullName);

      Alert.alert("Success", "Account Created");
    } catch (error: any) {
      Alert.alert("Register Failed", getFirebaseErrorMessage(error));
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View
              style={[
                styles.logo,
                {
                  backgroundColor: colors.primary,
                },
              ]}
            >
              <Ionicons name="calendar-outline" size={34} color="#FFF" />
            </View>

            <Text
              style={[
                styles.title,
                {
                  color: colors.text,
                },
              ]}
            >
              Schedule
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Create an account to start organizing your focus.
            </Text>

            <Text
              style={[
                styles.label,
                {
                  color: colors.text,
                },
              ]}
            >
              Full Name
            </Text>

            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.card,
                },
              ]}
            >
              <Ionicons
                name="person-outline"
                size={20}
                color={colors.secondaryText}
              />

              <TextInput
                placeholder="John Doe"
                placeholderTextColor={colors.secondaryText}
                value={fullName}
                onChangeText={setFullName}
                style={[
                  styles.input,
                  {
                    color: colors.text,
                  },
                ]}
              />
            </View>

            <Text
              style={[
                styles.label,
                {
                  color: colors.text,
                },
              ]}
            >
              Email Address
            </Text>

            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.card,
                },
              ]}
            >
              <Ionicons
                name="mail-outline"
                size={20}
                color={colors.secondaryText}
              />

              <TextInput
                placeholder="name@example.com"
                placeholderTextColor={colors.secondaryText}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                style={[
                  styles.input,
                  {
                    color: colors.text,
                  },
                ]}
              />
            </View>

            <Text
              style={[
                styles.label,
                {
                  color: colors.text,
                },
              ]}
            >
              Password
            </Text>

            <View
              style={[
                styles.inputContainer,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.card,
                },
              ]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={colors.secondaryText}
              />

              <TextInput
                placeholder="••••••••"
                placeholderTextColor={colors.secondaryText}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                style={[
                  styles.input,
                  {
                    color: colors.text,
                  },
                ]}
              />

              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color={colors.secondaryText}
                />
              </TouchableOpacity>
            </View>

            <Text
              style={[
                styles.passwordHint,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              At least 8 characters
            </Text>

            <View style={styles.termsContainer}>
              <Switch
                value={acceptedTerms}
                onValueChange={setAcceptedTerms}
                trackColor={{
                  false: colors.border,
                  true: colors.primary,
                }}
                thumbColor={darkMode ? colors.card : "#FFFFFF"}
              />

              <Text
                style={[
                  styles.termsText,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                I agree to the{" "}
                <Text
                  style={{
                    color: colors.primary,
                  }}
                >
                  Terms of Service
                </Text>{" "}
                and{" "}
                <Text
                  style={{
                    color: colors.primary,
                  }}
                >
                  Privacy Policy
                </Text>
                .
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.registerButton,
                {
                  backgroundColor: colors.primary,
                },
              ]}
              onPress={handleRegister}
            >
              <Text
                style={[
                  styles.registerText,
                  {
                    color: colors.background,
                  },
                ]}
              >
                Register →
              </Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View
                style={[
                  styles.divider,
                  {
                    backgroundColor: colors.border,
                  },
                ]}
              />

              <Text
                style={[
                  styles.dividerText,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                OR REGISTER WITH
              </Text>

              <View
                style={[
                  styles.divider,
                  {
                    backgroundColor: colors.border,
                  },
                ]}
              />
            </View>

            <View style={styles.socialRow}>
              <TouchableOpacity
                style={[
                  styles.socialButton,
                  {
                    borderColor: colors.border,
                    backgroundColor: colors.card,
                  },
                ]}
                onPress={signIn}
              >
                <FontAwesome name="google" size={20} color="#EA4335" />

                <Text
                  style={[
                    styles.socialText,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  Google
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.socialButton,
                  {
                    borderColor: colors.border,
                    backgroundColor: colors.card,
                  },
                ]}
              >
                <Ionicons name="logo-apple" size={20} color={colors.text} />

                <Text
                  style={[
                    styles.socialText,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  Apple
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footer}>
              <Text
                style={{
                  color: colors.secondaryText,
                }}
              >
                Already have an account?
              </Text>

              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text
                  style={[
                    styles.login,
                    {
                      color: colors.primary,
                    },
                  ]}
                >
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  logo: {
    width: 72,
    height: 72,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 20,
  },

  title: {
    fontSize: 36,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 16,
  },

  subtitle: {
    textAlign: "center",
    marginTop: 8,
    marginBottom: 32,
  },

  label: {
    fontWeight: "600",
    marginBottom: 8,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  input: {
    flex: 1,
    paddingVertical: 16,
    marginLeft: 12,
  },

  passwordHint: {
    fontSize: 12,
    marginTop: -8,
    marginBottom: 20,
  },

  termsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  termsText: {
    flex: 1,
    marginLeft: 8,
  },

  registerButton: {
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },

  registerText: {
    fontWeight: "700",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },

  divider: {
    flex: 1,
    height: 1,
  },

  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
  },

  socialRow: {
    flexDirection: "row",
    gap: 12,
  },

  socialButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },

  socialText: {
    marginLeft: 8,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 32,
  },

  login: {
    marginLeft: 4,
    fontWeight: "600",
  },
});
