import React, { createContext, useContext, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

const lightTheme = {
  background: "#F8FAFC",
  card: "#FFFFFF",
  text: "#111827",
  secondaryText: "#6B7280",
  primary: "#2563EB",
  border: "#E5E7EB",
  error: "#EF4444",
};

const darkTheme = {
  background: "#111827",
  card: "#1F2937",
  text: "#FFFFFF",
  secondaryText: "#9CA3AF",
  primary: "#60A5FA",
  border: "#374151",
  error: "#F87171",
};

type ThemeContextType = {
  darkMode: boolean;
  toggleTheme: () => Promise<void>;
  colors: typeof lightTheme;
};

const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");

        if (savedTheme) {
          setDarkMode(savedTheme === "dark");
        }
      } catch (error) {
        console.log("Error loading theme:", error);
      }
    };

    loadTheme();
  }, []);

  const toggleTheme = async () => {
    try {
      const newValue = !darkMode;

      setDarkMode(newValue);

      await AsyncStorage.setItem("theme", newValue ? "dark" : "light");
    } catch (error) {
      console.log("Error saving theme:", error);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme,
        colors: darkMode ? darkTheme : lightTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
