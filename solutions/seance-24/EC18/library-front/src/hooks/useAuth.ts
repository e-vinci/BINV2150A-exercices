// SOLUTION EC17 - étapes 2 et 3 : fichier ajouté (session : token dans le localStorage, utilisateur chargé par un effet ; appelé une seule fois dans App)
import { useEffect, useState } from "react";
import type { RegisterData, User } from "../models/user";
import * as authService from "../services/auth.service";

const TOKEN_KEY = "library.token";

export const useAuth = () => {
  // SOLUTION EC17 - étape 3 : le token survit au rechargement de la page
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState<User | null>(null);

  // SOLUTION EC17 - étape 3 : l'utilisateur est chargé à chaque nouveau token ; un token refusé par le backend déconnecte
  useEffect(() => {
    if (!token) return; // personne n'est connecté
    authService
      .getMe(token)
      .then(setUser)
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      });
  }, [token]);

  const login = async (email: string, password: string) => {
    const newToken = await authService.login(email, password); // lève une erreur si refusé
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  };

  const register = async (data: RegisterData) => {
    const newToken = await authService.register(data); // lève une erreur si refusé
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  return { token, user, login, register, logout };
};
