import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { useEffect, useState } from "react";

import { auth } from "../../firebase/config";

import { logout } from "../../services/auth.service";
import { useTheme } from "../../context/ThemeContext";
import { useNavigation, useRoute } from "@react-navigation/native";
import { onAuthStateChanged, User } from "firebase/auth";

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { darkMode, toggleTheme, colors } = useTheme();
  const [user, setUser] = useState<User | null>(auth.currentUser);

  const route = useRoute<any>();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (route.params?.updatedName) {
      setUser((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          displayName: route.params.updatedName,
        };
      });
    }
  }, [route.params?.updatedName]);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: logout,
      },
    ]);
  };

  const SettingItem = ({
    icon,
    iconColor,
    title,
    subtitle,
    right,
    onPress,
    danger,
  }: any) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.left}>
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: iconColor + "20",
            },
          ]}
        >
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>

        <View>
          <Text
            style={[
              styles.settingTitle,
              {
                color: danger ? colors.error : colors.text,
              },
            ]}
          >
            {title}
          </Text>

          {subtitle && (
            <Text
              style={[styles.settingSubtitle, { color: colors.secondaryText }]}
            >
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      {right}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
      edges={["left", "right"]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.background,
            },
          ]}
        >
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={[styles.avatarText, { color: colors.background }]}>
              {(
                user?.displayName?.[0] ||
                user?.email?.[0] ||
                "U"
              ).toUpperCase()}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user?.displayName || "User"}
            </Text>

            <Text
              style={[
                styles.userEmail,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              {user?.email}
            </Text>

            <View
              style={[
                styles.badge,
                {
                  backgroundColor: colors.background,
                },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  {
                    color: colors.primary,
                  },
                ]}
              >
                Premium Member
              </Text>
            </View>
          </View>
        </View>
        <SettingItem
          icon="person-outline"
          iconColor={colors.primary}
          title="Profile"
          subtitle="Update your full name"
          onPress={() => navigation.navigate("Profile" as never)}
          right={
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.secondaryText}
            />
          }
        />
        <Text style={[styles.section, { color: colors.primary }]}>
          PREFERENCES
        </Text>

        <View style={[styles.card, { backgroundColor: colors.background }]}>
          <SettingItem
            icon="moon-outline"
            iconColor={colors.primary}
            title="Dark Mode"
            subtitle="Adjust visual appearance"
            right={
              <Switch
                value={darkMode}
                onValueChange={toggleTheme}
                trackColor={{
                  false: colors.border,
                  true: colors.primary,
                }}
                thumbColor={darkMode ? colors.card : "#FFFFFF"}
              />
            }
          />

          <SettingItem
            icon="notifications-outline"
            iconColor={colors.primary}
            title="Notification Settings"
            subtitle="Push, Email, and SMS"
            right={
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.secondaryText}
              />
            }
          />

          <SettingItem
            icon="alarm-outline"
            iconColor={colors.primary}
            title="Reminder Preferences"
            subtitle="Default 15 mins before event"
            right={
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.secondaryText}
              />
            }
          />
        </View>

        <Text style={[styles.section, { color: colors.text }]}>SYSTEM</Text>

        <View style={styles.card}>
          <SettingItem
            icon="information-circle-outline"
            iconColor={colors.primary}
            title="About"
            subtitle="Version 1.0.0"
            right={
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.secondaryText}
              />
            }
          />

          <SettingItem
            icon="log-out-outline"
            iconColor={colors.error}
            title="Logout"
            subtitle="Sign out of your account"
            danger
            onPress={handleLogout}
          />
        </View>

        <View style={styles.footer}>
          <Ionicons name="shield-checkmark" size={40} color="#2563EB" />

          <Text style={[styles.footerText, { color: colors.secondaryText }]}>
            Your schedule is encrypted and private. We never sell your data.
          </Text>

          <View style={styles.footerLinks}>
            <Text style={{ color: colors.primary }}>Privacy Policy</Text>

            <Text>•</Text>

            <Text style={{ color: colors.primary }}>Terms of Service</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  profileCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    marginBottom: 24,
    elevation: 2,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  avatarText: {
    fontSize: 28,
    fontWeight: "700",
  },

  userName: {
    fontSize: 22,
    fontWeight: "700",
  },

  userEmail: {
    marginTop: 4,
  },

  badge: {
    alignSelf: "flex-start",
    marginTop: 8,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  badgeText: {
    fontSize: 12,
  },

  section: {
    fontWeight: "700",
    marginBottom: 12,
    marginTop: 8,
  },

  card: {
    borderRadius: 20,
    marginBottom: 20,
  },

  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  settingSubtitle: {
    marginTop: 4,
    fontSize: 12,
  },

  footer: {
    marginTop: "auto",
    alignItems: "center",
  },

  footerText: {
    textAlign: "center",
    marginTop: 12,
    marginBottom: 16,
  },

  footerLinks: {
    flexDirection: "row",
    gap: 12,
  },
});
