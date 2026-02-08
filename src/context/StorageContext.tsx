import React, { createContext, useContext, useEffect, useState } from "react";

export interface User {
  name: string;
  email: string;
}

export interface DailyEntry {
  date: string;
  sleepDuration: string;
  lateSleep: boolean;
  screenTime: string;
  lateMobile: boolean;
  activity: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  water: string;
  mood: string;
  score?: number; // Calculated score
}

export interface UserSettings {
  notifications: boolean;
  reminders: boolean;
  darkMode: boolean;
  shareData: boolean;
}

interface StorageContextType {
  user: User | null;
  dailyEntries: DailyEntry[];
  settings: UserSettings;
  login: (email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  saveEntry: (entry: Omit<DailyEntry, "date" | "score">) => void;
  hasEntryForToday: () => boolean;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export const StorageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("wellspring_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [dailyEntries, setDailyEntries] = useState<DailyEntry[]>(() => {
    const saved = localStorage.getItem("wellspring_entries");
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem("wellspring_settings");
    return saved ? JSON.parse(saved) : {
      notifications: true,
      reminders: true,
      darkMode: false,
      shareData: false,
    };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("wellspring_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("wellspring_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("wellspring_entries", JSON.stringify(dailyEntries));
  }, [dailyEntries]);

  useEffect(() => {
    localStorage.setItem("wellspring_settings", JSON.stringify(settings));
    // Apply dark mode immediately
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const login = (email: string) => {
    // Simulating login by just setting the user if they exist in a "mock" DB or just allowing any email for now
    // For this context, we'll just set the user as logged in with that email
    // Real app would verify credentials
    setUser({ name: "User", email });
  };

  const signup = (name: string, email: string) => {
    setUser({ name, email });
  };

  const logout = () => {
    setUser(null);
  };

  const calculateScore = (entry: Omit<DailyEntry, "date" | "score">): number => {
    let score = 100;

    // Sleep penalty
    if (entry.sleepDuration === "low") score -= 15;
    if (entry.sleepDuration === "high") score -= 5;
    if (entry.lateSleep) score -= 10;

    // Screen time penalty
    if (entry.screenTime === "high") score -= 20;
    if (entry.screenTime === "normal") score -= 5;
    if (entry.lateMobile) score -= 10;

    // Activity bonus/penalty
    if (entry.activity === "none") score -= 15;
    if (entry.activity === "light") score -= 5;
    if (entry.activity === "moderate") score += 5; // Bonus? Or just no penalty. Let's keep it max 100.

    // Diet
    if (entry.breakfast === "skipped" || entry.breakfast === "unhealthy") score -= 5;
    if (entry.lunch === "outside") score -= 5;
    if (entry.dinner === "heavy") score -= 5;

    // Water
    if (entry.water === "low") score -= 10;

    // Mood (just tracking, maybe affects score?)
    if (entry.mood === "stressed") score -= 5;

    return Math.max(0, Math.min(100, score));
  };

  const saveEntry = (entryData: Omit<DailyEntry, "date" | "score">) => {
    const today = new Date().toISOString().split("T")[0];
    const score = calculateScore(entryData);

    const newEntry: DailyEntry = {
      ...entryData,
      date: today,
      score,
    };

    setDailyEntries((prev) => {
      // Remove existing entry for today if any
      const filtered = prev.filter((e) => e.date !== today);
      return [...filtered, newEntry];
    });
  };

  const hasEntryForToday = () => {
    const today = new Date().toISOString().split("T")[0];
    return dailyEntries.some((e) => e.date === today);
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <StorageContext.Provider value={{
      user,
      dailyEntries,
      settings,
      login,
      signup,
      logout,
      saveEntry,
      hasEntryForToday,
      updateSettings
    }}>
      {children}
    </StorageContext.Provider>
  );
};

export const useStorage = () => {
  const context = useContext(StorageContext);
  if (context === undefined) {
    throw new Error("useStorage must be used within a StorageProvider");
  }
  return context;
};
