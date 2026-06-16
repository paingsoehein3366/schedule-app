import {
  View,
  Text,
  Button,
  FlatList,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useEffect, useState } from "react";

import {
  completeTask,
  deleteTask,
  getTasksByDate,
} from "../../services/task.service";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";
export default function HomeScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<any>();
  const [tasks, setTasks] = useState<any[]>([]);

  const today = new Date().toISOString().split("T")[0];

  const loadTasks = async () => {
    const data = await getTasksByDate(today);

    setTasks(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, []),
  );

  const handleDelete = (id: string) => {
    Alert.alert("Delete Task", "Are you sure?", [
      {
        text: "Cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteTask(id);

          loadTasks();
        },
      },
    ]);
  };
  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED",
  ).length;

  const progress =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: colors.background,
      }}
      edges={["left", "right"]}
    >
      <Text style={[styles.date, { color: colors.secondaryText }]}>
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
      </Text>

      <Text style={[styles.greeting, { color: colors.text }]}>
        Good Morning
      </Text>
      <View style={[styles.progressCard, { backgroundColor: colors.primary }]}>
        <View>
          <Text style={[styles.progressTitle, { color: colors.background }]}>
            Your Progress
          </Text>

          <Text style={[styles.progressSubtitle, { color: colors.background }]}>
            {completedTasks}/{tasks.length} tasks completed
          </Text>
        </View>

        <Text style={[styles.progressPercent, { color: colors.background }]}>
          {progress}%
        </Text>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Today's Tasks
        </Text>

        <TouchableOpacity>
          <Text style={{ color: colors.primary }}>View all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={() => (
          <View style={[styles.emptyCard, { borderColor: colors.background }]}>
            <Ionicons
              name="document-text-outline"
              size={48}
              color={colors.text}
            />

            <Text style={[styles.emptyText, { color: colors.secondaryText }]}>
              Focus on your next big goal.
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View
            style={[
              styles.taskCard,
              { backgroundColor: colors.card, shadowColor: colors.card },
            ]}
          >
            <TouchableOpacity
              onPress={async () => {
                if (item.status === "PENDING") {
                  await completeTask(item.id);

                  loadTasks();
                }
              }}
            >
              <Ionicons
                name={
                  item.status === "COMPLETED"
                    ? "checkmark-circle"
                    : "ellipse-outline"
                }
                size={24}
                color={
                  item.status === "COMPLETED"
                    ? colors.primary
                    : colors.secondaryText
                }
              />
            </TouchableOpacity>

            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text
                style={[
                  styles.taskTitle,
                  {
                    textDecorationLine:
                      item.status === "COMPLETED" ? "line-through" : "none",
                    color:
                      item.status === "COMPLETED"
                        ? colors.secondaryText
                        : colors.text,
                  },
                ]}
              >
                {item.title}
              </Text>

              <Text style={[styles.taskTime, { color: colors.secondaryText }]}>
                🕒 {item.time}
              </Text>
            </View>

            <View style={styles.actions}>
              <View
                style={[
                  styles.priorityDot,
                  { backgroundColor: colors.primary },
                ]}
              />

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("Edit Task", {
                    task: item,
                  })
                }
              >
                <Feather name="edit-2" size={18} color="#9CA3AF" />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Feather name="trash-2" size={18} color="#D1D5DB" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate("Add Task")}
      >
        <Ionicons name="add" size={28} color="#FFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  date: {
    marginVertical: 8,
  },

  greeting: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 20,
  },

  progressCard: {
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  progressTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  progressSubtitle: {
    marginTop: 8,
  },

  progressPercent: {
    fontSize: 42,
    fontWeight: "700",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "600",
  },

  taskCard: {
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  taskTitle: {
    fontSize: 16,
    fontWeight: "500",
  },

  taskTime: {
    marginTop: 6,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  emptyCard: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 16,
    padding: 40,
    alignItems: "center",
  },

  emptyText: {
    marginTop: 12,
  },

  fab: {
    position: "absolute",

    right: 20,

    bottom: 20,

    width: 56,

    height: 56,

    borderRadius: 28,
    justifyContent: "center",

    alignItems: "center",

    elevation: 6,
  },
});
