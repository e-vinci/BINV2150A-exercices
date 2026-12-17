import { useEffect, useState } from "react";
import type { User } from "../models/user";
import * as authService from "../services/auth.service";
import type { RegisterData } from "../services/auth.service";

const TOKEN_KEY = "library.token";

export const useAuth = () => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState<User | null>(null);

  const saveToken = (newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  };

  const login = async (email: string, password: string) => {
    const newToken = await authService.login(email, password);
    saveToken(newToken);
  };

  const register = async (data: RegisterData) => {
    const newToken = await authService.register(data);
    saveToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    if (!token) return; 
    authService
      .getMe(token)
      .then((me) => setUser(me))
      .catch(() => {
        
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      });
  }, [token]);

  return { token, user, login, register, logout };
};