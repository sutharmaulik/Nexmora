"use client";

import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  type User,
} from "firebase/auth";
import { auth } from "@/firebase/config";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = (email: string, password: string) => {
    if (!auth) throw new Error("Firebase is not configured");
    return signInWithEmailAndPassword(auth, email, password);
  };

  const resetPassword = (email: string) => {
    if (!auth) throw new Error("Firebase is not configured");
    return sendPasswordResetEmail(auth, email);
  };

  const logout = () => (auth ? signOut(auth) : Promise.resolve());

  return { user, loading, login, logout, resetPassword, isAuthenticated: !!user };
}
