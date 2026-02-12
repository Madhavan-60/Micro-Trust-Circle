"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

// Default admin account (always exists)
const ADMIN_ACCOUNT = {
  id: "admin-1",
  name: "Madhavan",
  email: "madhavan@fintrust.io",
  phone: "+91 98765 43210",
  role: "Admin",
  avatar: "M",
  joinDate: "2026-01-05",
  trustScore: 95,
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem("fintrust_users");
      const savedSession = localStorage.getItem("fintrust_session");
      if (savedUsers) setRegisteredUsers(JSON.parse(savedUsers));
      if (savedSession) setCurrentUser(JSON.parse(savedSession));
    } catch (e) {}
    setLoaded(true);
  }, []);

  // Persist users to localStorage
  useEffect(() => {
    if (loaded && registeredUsers.length > 0) {
      localStorage.setItem("fintrust_users", JSON.stringify(registeredUsers));
    }
  }, [registeredUsers, loaded]);

  // Persist session
  useEffect(() => {
    if (loaded) {
      if (currentUser) {
        localStorage.setItem("fintrust_session", JSON.stringify(currentUser));
      } else {
        localStorage.removeItem("fintrust_session");
      }
    }
  }, [currentUser, loaded]);

  const signup = useCallback((name, email, phone, password) => {
    // Check if email already exists
    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase())
      || email.toLowerCase() === ADMIN_ACCOUNT.email.toLowerCase();
    if (exists) return { success: false, error: "An account with this email already exists" };

    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      password, // In production, this would be hashed
      role: "Member",
      avatar: name.charAt(0).toUpperCase(),
      joinDate: new Date().toISOString().split("T")[0],
      trustScore: 50, // New members start with 50
    };
    setRegisteredUsers(prev => [...prev, newUser]);
    return { success: true, user: newUser };
  }, [registeredUsers]);

  const login = useCallback((email, password) => {
    // Check admin account
    if (email.toLowerCase() === ADMIN_ACCOUNT.email.toLowerCase()) {
      // Admin uses password "Admin@123" (for demo)
      if (password === "Admin@123") {
        setCurrentUser(ADMIN_ACCOUNT);
        return { success: true, user: ADMIN_ACCOUNT };
      }
      return { success: false, error: "Incorrect password" };
    }

    // Check registered users
    const user = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, error: "No account found with this email" };
    if (user.password !== password) return { success: false, error: "Incorrect password" };

    const { password: _, ...safeUser } = user;
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  }, [registeredUsers]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const isAdmin = currentUser?.role === "Admin";
  const isLoggedIn = !!currentUser;

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAdmin,
      isLoggedIn,
      loaded,
      signup,
      login,
      logout,
      registeredUsers,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
