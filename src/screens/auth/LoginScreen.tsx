import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons, FontAwesome } from "@expo/vector-icons";

import { login } from "../../services/auth.service";
import { useGoogleAuth } from "./google-auth.service";
import { useTheme } from "../../context/ThemeContext";
import { getFirebaseErrorMessage } from "../../constants";

export default function LoginScreen({ navigation }: any) {
  const { colors } = useTheme();
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const { signIn } = useGoogleAuth();

  const handleLogin = async () => {
    try {
      if (!email.trim() || !password.trim()) {
        Alert.alert("Validation", "Please fill all fields");

        return;
      }
      if (!isValidEmail(email)) {
        Alert.alert("Validation", "Please enter a valid email address");
        return;
      }
      setLoading(true);
      await login(email, password);
    } catch (error: any) {
      Alert.alert("Login Failed", getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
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
              Welcome back
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Please enter your details to sign in
            </Text>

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
                  backgroundColor: colors.card,
                  borderColor: colors.border,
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
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                style={[
                  styles.input,
                  {
                    color: colors.text,
                  },
                ]}
              />
            </View>

            <View style={styles.passwordHeader}>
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

              <TouchableOpacity>
                <Text style={{ color: colors.primary }}>Forgot?</Text>
              </TouchableOpacity>
            </View>

            <View
              style={[
                styles.inputContainer,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={colors.secondaryText}
              />

              <TextInput
                placeholder="Enter your password"
                placeholderTextColor={colors.secondaryText}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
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

            <TouchableOpacity
              style={[
                styles.loginButton,
                {
                  backgroundColor: colors.primary,
                },
                loading && styles.loginButtonDisabled,
              ]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator color={colors.background} />

                  <Text
                    style={[
                      styles.loginText,
                      {
                        color: colors.background,
                      },
                    ]}
                  >
                    Signing In...
                  </Text>
                </View>
              ) : (
                <Text
                  style={[
                    styles.loginText,
                    {
                      color: colors.background,
                    },
                  ]}
                >
                  Login
                </Text>
              )}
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
                OR CONTINUE WITH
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
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                ]}
                onPress={signIn}
              >
                <FontAwesome name="google" size={18} color="#EA4335" />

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
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons name="logo-apple" size={22} color={colors.text} />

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
                Don't have an account?
              </Text>

              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text
                  style={[
                    styles.register,
                    {
                      color: colors.primary,
                    },
                  ]}
                >
                  Register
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
  loginButtonDisabled: {
    opacity: 0.8,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  loginText: {
    fontWeight: "700",
    fontSize: 16,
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
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 24,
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
    marginBottom: 20,
  },

  input: {
    flex: 1,
    paddingVertical: 16,
    marginLeft: 12,
  },

  passwordHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  loginButton: {
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
    marginTop: 10,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 32,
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
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  socialText: {
    marginLeft: 8,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 40,
  },

  register: {
    fontWeight: "600",
    marginLeft: 4,
  },
});
