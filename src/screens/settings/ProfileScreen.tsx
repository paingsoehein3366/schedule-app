import { useState } from "react";
import {
  Alert,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
} from "react-native";
import { auth } from "../../firebase/config";
import { updateUserProfile } from "../../services/auth.service";
import { useNavigation } from "@react-navigation/native";
import { useLoading } from "../../context/LoadingContext";
import { useTheme } from "../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<any>();
  const user = auth.currentUser;

  const [fullName, setFullName] = useState(user?.displayName || "");

  const { showLoading, hideLoading } = useLoading();

  const handleUpdate = async () => {
    try {
      showLoading();

      if (!user) {
        Alert.alert("Error", "User not found");
        return;
      }

      if (!fullName.trim()) {
        Alert.alert("Error", "Full name is required");
        return;
      }

      await updateUserProfile(user, fullName.trim());

      Alert.alert("Success", "Profile updated successfully");

      navigation.navigate("Settings", {
        updatedName: fullName.trim(),
      });
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      hideLoading();
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={{
          borderWidth: 1,
          borderRadius: 12,
          padding: 12,
          marginBottom: 16,
          color: colors.secondaryText,
          borderColor: colors.secondaryText,
          backgroundColor: colors.card,
        }}
      />
      <TouchableOpacity
        style={[styles.updateButton, { backgroundColor: colors.primary }]}
        onPress={handleUpdate}
      >
        <Ionicons name="save-outline" size={20} color={colors.background} />

        <Text style={[styles.updateButtonText, { color: colors.background }]}>
          Update Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  updateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },

  updateButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
