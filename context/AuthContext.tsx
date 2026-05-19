"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("forever_ai_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const register = async (name: string, email: string, password: string) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return { success: false, error: "All fields are required." };
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      return { success: false, error: "Please enter a valid email." };
    }
    if (password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters." };
    }

    // Check if email already registered
    const accounts = JSON.parse(localStorage.getItem("forever_ai_accounts") || "[]");
    if (accounts.find((a: { email: string }) => a.email === email)) {
      return { success: false, error: "This email is already registered." };
    }

    // Save account
    accounts.push({ name, email, password });
    localStorage.setItem("forever_ai_accounts", JSON.stringify(accounts));

    const newUser = { name, email };
    localStorage.setItem("forever_ai_user", JSON.stringify(newUser));
    setUser(newUser);
    return { success: true };
  };

  const login = async (email: string, password: string) => {
    if (!email.trim() || !password.trim()) {
      return { success: false, error: "Email and password are required." };
    }

    const accounts = JSON.parse(localStorage.getItem("forever_ai_accounts") || "[]");
    const found = accounts.find(
      (a: { email: string; password: string }) => a.email === email && a.password === password
    );

    if (!found) {
      return { success: false, error: "Incorrect email or password." };
    }

    const loggedIn = { name: found.name, email: found.email };
    localStorage.setItem("forever_ai_user", JSON.stringify(loggedIn));
    setUser(loggedIn);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("forever_ai_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
