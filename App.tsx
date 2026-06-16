import { LoadingProvider } from "./src/context/LoadingContext";
import { ThemeProvider } from "./src/context/ThemeContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <ThemeProvider>
      <LoadingProvider>
        <AppNavigator />
      </LoadingProvider>
    </ThemeProvider>
  );
}
