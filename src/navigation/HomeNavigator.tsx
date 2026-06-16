import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/home/HomeScreen";
import AddTaskScreen from "../screens/home/AddTaskScreen";
import EditTaskScreen from "../screens/home/EditTaskScreen";
import { useTheme } from "../context/ThemeContext";

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },

        headerTintColor: colors.text,

        headerTitleStyle: {
          color: colors.text,
        },

        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Add Task" component={AddTaskScreen} />
      <Stack.Screen name="Edit Task" component={EditTaskScreen} />
    </Stack.Navigator>
  );
}
