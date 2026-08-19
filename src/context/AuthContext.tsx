"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { saveToken, clearToken } from "@/lib/api";

interface AuthCtx {
  loggedIn: boolean;
  username: string;
  login: (name: string, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthCtx>({
  loggedIn: false,
  username: "",
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    setLoggedIn(sessionStorage.getItem("nero_login") === "1");
    setUsername(sessionStorage.getItem("nero_user") || "");
  }, []);

  const login = (name: string, token: string) => {
    sessionStorage.setItem("nero_login", "1");
    sessionStorage.setItem("nero_user", name);
    saveToken(token);
    setLoggedIn(true);
    setUsername(name);
  };

  const logout = () => {
    sessionStorage.removeItem("nero_login");
    sessionStorage.removeItem("nero_user");
    clearToken();
    setLoggedIn(false);
    setUsername("");
  };

  return (
    <AuthContext.Provider value={{ loggedIn, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
