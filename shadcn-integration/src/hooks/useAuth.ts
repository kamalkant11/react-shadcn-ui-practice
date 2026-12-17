
import { useCallback, useContext } from "react";

import { AuthContext } from "@/context/AuthContext";
import { loginUserApi, registerUserApi } from "@/api/authApi";
import type { RegisterFormValues, LoginFormValues } from "@/schemas/auth";

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  const { isAuthenticated, setToken } = context;

  const register = async (authData: RegisterFormValues) => {
    const response = await registerUserApi(authData);

    if (!response.token) {
      throw new Error("Authentication response did not contain a token");
    }

    setToken(response.token);
    return response;
  };

  const login = async (authData: LoginFormValues) => {
    const response = await loginUserApi(authData);

    if (!response.token) {
      throw new Error("Authentication response did not contain a token");
    }

    setToken(response.token);
    return response;
  };

  const logout = useCallback(() => {
    setToken(null);
  }, [setToken]);

  return { isAuthenticated, register, login, logout };
}
