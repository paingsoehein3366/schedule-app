import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import { useNavigation, useRoute } from "@react-navigation/native";

import { Ionicons } from "@expo/vector-icons";

import { updateTask } from "../../services/task.service";
import { useTheme } from "../../context/ThemeContext";

export default function EditTaskScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<any>();

  const route = useRoute<any>();

  const { task } = route.params;

  const [title, setTitle] = useState(task.title);

  const [date, setDate] = useState(() => {
    return task.date ? new Date(task.date) : new Date();
  });

  const [time, setTime] = useState(() => {
    const [hours, minutes] = task.time.split(":");

    const d = new Date();

    d.setHours(Number(hours));
    d.setMinutes(Number(minutes));

    return d;
  });
  const next7Days = Array.from({ length: 7 }, (_, index) => {
    const d = new Date();

    d.setDate(d.getDate() + index);

    return d;
  });

  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    try {
      if (!title.trim()) {
        Alert.alert("Validation", "Please enter task title.");

        return;
      }

      setLoading(true);

      const formattedTime = time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      const formattedDate = date.toISOString().split("T")[0];

      await updateTask(task.id, title, formattedDate, formattedTime);

      Alert.alert("Success", "Task Updated");

      navigation.goBack();
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: colors.background },
            ]}
          >
            <Ionicons name="create-outline" size={30} color={colors.primary} />
          </View>

          <Text
            style={[
              styles.title,
              {
                color: colors.text,
              },
            ]}
          >
            Edit Task
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            Update your task details
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <Text
            style={[
              styles.label,
              {
                color: colors.text,
              },
            ]}
          >
            Task Name
          </Text>

          <TextInput
            placeholder="Task title"
            value={title}
            onChangeText={setTitle}
            style={[
              styles.input,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholderTextColor={colors.secondaryText}
          />
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <View style={styles.dateHeader}>
            <Text
              style={[
                styles.label,
                {
                  color: colors.text,
                },
              ]}
            >
              Select Date
            </Text>

            <TouchableOpacity onPress={() => setDate(new Date())}>
              <Text
                style={[
                  styles.today,
                  {
                    color: colors.primary,
                  },
                ]}
              >
                Today
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {next7Days.map((d) => {
              const isSelected = d.toDateString() === date.toDateString();

              return (
                <TouchableOpacity
                  key={d.toISOString()}
                  style={[
                    styles.dateCard,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : colors.background,
                    },
                  ]}
                  onPress={() => setDate(d)}
                >
                  <Text
                    style={{
                      color: isSelected ? "#FFF" : colors.secondaryText,
                    }}
                  >
                    {d.toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </Text>

                  <Text
                    style={[
                      styles.dayNumber,
                      {
                        color: isSelected ? "#FFF" : colors.text,
                      },
                    ]}
                  >
                    {d.getDate()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <Text
            style={[
              styles.label,
              {
                color: colors.text,
              },
            ]}
          >
            Time
          </Text>
          <DateTimePicker
            value={time}
            mode="time"
            display="spinner"
            textColor={colors.primary}
            onChange={(event, selectedTime) => {
              if (selectedTime) {
                setTime(selectedTime);
              }
            }}
          />
        </View>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: colors.primary,
            },
            loading && {
              opacity: 0.8,
            },
          ]}
          disabled={loading}
          onPress={handleUpdate}
        >
          {loading ? (
            <ActivityIndicator color={colors.background} />
          ) : (
            <>
              <Ionicons
                name="save-outline"
                size={22}
                color={colors.background}
              />

              <Text
                style={[
                  styles.buttonText,
                  {
                    color: colors.background,
                  },
                ]}
              >
                Update Task
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginBottom: 32,
  },

  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 16,
  },

  subtitle: {
    marginTop: 6,
  },

  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  input: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    fontSize: 16,
  },

  timeCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 20,
    marginBottom: 32,
  },

  timeLabel: {
    fontSize: 14,
  },

  timeValue: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },

  button: {
    borderRadius: 18,
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  dateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  today: {
    fontWeight: "600",
  },

  dateCard: {
    width: 60,
    height: 80,
    borderRadius: 16,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  dayNumber: {
    fontSize: 24,
    fontWeight: "700",
  },
});
