import { View, Text, FlatList, StyleSheet } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { useEffect, useState } from "react";
import { getCompletedTasks } from "../../services/task.service";
import { useTheme } from "../../context/ThemeContext";

export default function HistoryScreen() {
  const { colors } = useTheme();
  const [tasks, setTasks] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getCompletedTasks();

      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleRefresh = async () => {
    try {
      setRefreshing(true);

      await loadTasks();
    } finally {
      setRefreshing(false);
    }
  };

  const totalTasks = tasks.length;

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
      <View
        style={[
          styles.summaryCard,
          {
            backgroundColor: colors.card,
          },
        ]}
      >
        <View>
          <Text
            style={[
              styles.summaryLabel,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            Completion Rate
          </Text>

          <Text
            style={[
              styles.summaryValue,
              {
                color: colors.text,
              },
            ]}
          >
            {totalTasks > 0 ? "85%" : "0%"}
          </Text>

          <Text
            style={[
              styles.summarySub,
              {
                color: colors.primary,
              },
            ]}
          >
            +4% from last week
          </Text>
        </View>

        <View>
          <Text style={styles.summaryLabel}>Total Tasks</Text>

          <Text
            style={[
              styles.summaryValue,
              {
                color: colors.text,
              },
            ]}
          >
            {totalTasks}
          </Text>
        </View>
      </View>

      <View style={styles.historyHeader}>
        <Text
          style={[
            styles.historyTitle,
            {
              color: colors.text,
            },
          ]}
        >
          History
        </Text>

        <Text
          style={[
            styles.filterText,
            {
              color: colors.primary,
            },
          ]}
        >
          Filter
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        renderItem={({ item }) => (
          <View style={styles.timelineRow}>
            <View style={styles.timeline}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: colors.primary,
                  },
                ]}
              >
                <Ionicons name="checkmark" size={14} color="#FFF" />
              </View>

              <View
                style={[
                  styles.line,
                  {
                    backgroundColor: colors.border,
                  },
                ]}
              />
            </View>

            <View
              style={[
                styles.taskCard,
                {
                  backgroundColor: colors.card,
                },
              ]}
            >
              <View style={styles.taskHeader}>
                <Text
                  style={[
                    styles.taskTitle,
                    {
                      color: colors.text,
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

              <View style={styles.badges}>
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: colors.primary + "20",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: colors.primary,
                    }}
                  >
                    {item.priority ?? "Task"}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  summaryCard: {
    backgroundColor: "#FFF",

    borderRadius: 16,

    padding: 20,

    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 24,

    elevation: 2,
  },

  summaryLabel: {
    color: "#6B7280",
    fontSize: 12,
  },

  summaryValue: {
    fontSize: 32,
    fontWeight: "700",
  },

  summarySub: {
    color: "#F59E0B",
    marginTop: 4,
  },

  historyHeader: {
    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 16,
  },

  historyTitle: {
    fontSize: 28,

    fontWeight: "700",
  },

  filterText: {
    color: "#2563EB",
  },

  timelineRow: {
    flexDirection: "row",

    marginBottom: 20,
  },

  timeline: {
    alignItems: "center",

    marginRight: 12,
  },

  dot: {
    width: 24,

    height: 24,

    borderRadius: 12,

    backgroundColor: "#2563EB",

    justifyContent: "center",

    alignItems: "center",
  },

  line: {
    width: 2,

    flex: 1,

    backgroundColor: "#D1D5DB",

    marginTop: 4,
  },

  taskCard: {
    flex: 1,

    backgroundColor: "#FFF",

    borderRadius: 16,

    padding: 16,

    elevation: 2,
  },

  taskHeader: {
    flexDirection: "row",

    justifyContent: "space-between",
  },

  taskTitle: {
    flex: 1,

    fontWeight: "700",
  },

  taskTime: {
    color: "#6B7280",
  },

  badges: {
    flexDirection: "row",

    marginTop: 12,
  },

  badge: {
    backgroundColor: "#E0E7FF",

    paddingHorizontal: 10,

    paddingVertical: 4,

    borderRadius: 10,
  },
});
