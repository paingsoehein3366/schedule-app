import { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Calendar } from "react-native-calendars";
import { Ionicons } from "@expo/vector-icons";

import { getTasksByDate } from "../../services/task.service";
import { useTheme } from "../../context/ThemeContext";

export default function CalendarScreen() {
  const { colors } = useTheme();

  const today = new Date().toISOString().split("T")[0];

  const [selectedDate, setSelectedDate] = useState(today);
  const [tasks, setTasks] = useState<any[]>([]);

  const loadTasks = async (date: string) => {
    try {
      const data = await getTasksByDate(date);

      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadTasks(selectedDate);
  }, [selectedDate]);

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
      <Calendar
        current={today}
        hideExtraDays
        firstDay={1}
        onDayPress={(day) => {
          setSelectedDate(day.dateString);
        }}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: colors.primary,
          },
        }}
        theme={{
          backgroundColor: colors.background,
          calendarBackground: colors.card,

          selectedDayBackgroundColor: colors.primary,
          selectedDayTextColor: "#FFFFFF",

          todayTextColor: colors.primary,

          arrowColor: colors.text,
          monthTextColor: colors.text,

          dayTextColor: colors.text,
          textDisabledColor: colors.secondaryText,
          textSectionTitleColor: colors.secondaryText,

          textMonthFontSize: 24,
          textMonthFontWeight: "700",

          textDayFontSize: 14,
          textDayHeaderFontSize: 12,
        }}
      />

      <View style={styles.content}>
        <View style={styles.dateHeader}>
          <Text
            style={[
              styles.dateText,
              {
                color: colors.text,
              },
            ]}
          >
            {new Date(selectedDate).toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </Text>

          <Text
            style={[
              styles.taskCount,
              {
                color: colors.primary,
              },
            ]}
          >
            {tasks.length} Tasks
          </Text>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={() => (
            <Text
              style={{
                color: colors.secondaryText,
                textAlign: "center",
                marginTop: 20,
              }}
            >
              No tasks found
            </Text>
          )}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.taskCard,
                {
                  backgroundColor: colors.card,
                  shadowColor: colors.text,
                },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor:
                      item.priority === "HIGH"
                        ? colors.error
                        : item.priority === "MED"
                          ? colors.primary
                          : colors.secondaryText,
                  },
                ]}
              >
                <Ionicons name="briefcase" size={20} color="#FFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.taskTitle,
                    {
                      color: colors.text,
                    },
                    item.status === "COMPLETED" && {
                      textDecorationLine: "line-through",
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  {item.title}
                </Text>

                <Text
                  style={[
                    styles.taskTime,
                    {
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  {item.time}
                </Text>
              </View>

              <View>
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor:
                        item.priority === "HIGH"
                          ? colors.error + "20"
                          : item.priority === "MED"
                            ? colors.primary + "20"
                            : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color:
                        item.priority === "HIGH"
                          ? colors.error
                          : item.priority === "MED"
                            ? colors.primary
                            : colors.text,
                    }}
                  >
                    {item.priority || "Task"}
                  </Text>
                </View>

                <TouchableOpacity
                  style={{
                    marginTop: 10,
                  }}
                >
                  <Ionicons
                    name="ellipsis-vertical"
                    size={18}
                    color={colors.secondaryText}
                  />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    padding: 20,
  },

  dateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  dateText: {
    fontSize: 28,
    fontWeight: "700",
  },

  taskCount: {
    fontWeight: "600",
  },

  taskCard: {
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,

    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,

    justifyContent: "center",
    alignItems: "center",

    marginRight: 14,
  },

  taskTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  taskTime: {
    marginTop: 6,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  fab: {
    position: "absolute",

    bottom: 20,
    right: 20,

    width: 60,
    height: 60,
    borderRadius: 30,

    justifyContent: "center",
    alignItems: "center",

    elevation: 8,
  },
});
