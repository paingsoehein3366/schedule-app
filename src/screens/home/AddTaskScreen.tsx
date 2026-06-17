import { useState } from "react";

import {
  View,
  TextInput,
  Alert,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  Platform,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import { useNavigation } from "@react-navigation/native";

import { createTask } from "../../services/task.service";
import { useTheme } from "../../context/ThemeContext";

export default function AddTaskScreen() {
  const { colors, darkMode } = useTheme();
  const navigation = useNavigation<any>();
  const [priority, setPriority] = useState<"LOW" | "MED" | "HIGH">("MED");

  const [reminder, setReminder] = useState(true);
  const [title, setTitle] = useState("");
  const [showTimePicker, setShowTimePicker] = useState(false);
  const isAndroid = Platform.OS === "android";
  const nextMonth = Array.from({ length: 30 }, (_, index) => {
    const d = new Date();

    d.setDate(d.getDate() + index);

    return d;
  });
  const [date, setDate] = useState(new Date());

  const [time, setTime] = useState(new Date());

  const handleSave = async () => {
    try {
      if (!title.trim()) {
        Alert.alert("Validation", "Please enter task title.");

        return;
      }

      const formattedDate = date.toISOString().split("T")[0];

      const formattedTime = time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      await createTask(
        title,
        formattedDate,
        formattedTime,
        priority,
        reminder,
        "PENDING",
      );
      Alert.alert("Success", "Task Added");

      navigation.goBack();
    } catch (e: any) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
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
          placeholder="What needs to be done?"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor={colors.secondaryText}
          style={[
            styles.taskInput,
            {
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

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

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{
            marginBottom: 20,
          }}
        >
          {nextMonth.map((d) => {
            const isSelected = d.toDateString() === date.toDateString();

            return (
              <TouchableOpacity
                key={d.toISOString()}
                style={[
                  styles.dateCard,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.card,
                  },
                ]}
                onPress={() => setDate(d)}
              >
                <Text
                  style={{ color: isSelected ? "#FFF" : colors.secondaryText }}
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

        <View>
          <Text
            style={[
              styles.label,
              {
                color: colors.text,
              },
            ]}
          >
            Select Time
          </Text>
          {isAndroid && (
            <TouchableOpacity
              style={{
                backgroundColor: colors.card,
                padding: 10,
                borderRadius: 10,
              }}
              onPress={() => setShowTimePicker(true)}
            >
              <Text style={{ color: colors.text }}>
                {time.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </TouchableOpacity>
          )}
          {showTimePicker ||
            (!isAndroid && (
              <DateTimePicker
                value={time}
                mode="time"
                is24Hour={true}
                display={"spinner"}
                onChange={(event, selectedTime) => {
                  setShowTimePicker(false);

                  if (selectedTime) {
                    setTime(selectedTime);
                  }
                }}
              />
            ))}
        </View>

        <View
          style={[
            styles.reminderCard,
            {
              backgroundColor: colors.card,
            },
          ]}
        >
          <View>
            <Text
              style={{
                fontWeight: "600",
                color: colors.text,
              }}
            >
              Set Reminder
            </Text>

            <Text
              style={{
                color: colors.secondaryText,
              }}
            >
              Alert 15 mins before
            </Text>
          </View>

          <Switch
            value={reminder}
            onValueChange={setReminder}
            trackColor={{
              false: colors.border,
              true: colors.primary,
            }}
            thumbColor={darkMode ? colors.card : "#FFFFFF"}
          />
        </View>

        <View
          style={{
            flex: 1,
          }}
        />

        <TouchableOpacity
          style={[
            styles.saveButton,
            {
              backgroundColor: colors.primary,
            },
          ]}
          onPress={handleSave}
        >
          <Text style={[styles.saveText, { color: colors.background }]}>
            Save Task
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  inputText: {
    fontSize: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  taskInput: {
    borderBottomWidth: 1,
    paddingBottom: 12,
    marginBottom: 24,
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

  row: {
    flexDirection: "row",
  },

  card: {
    padding: 16,
    borderRadius: 12,
  },

  priorityContainer: {
    flexDirection: "row",
    borderRadius: 12,
  },

  priorityButton: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    borderRadius: 12,
  },

  reminderCard: {
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  saveButton: {
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },

  saveText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
