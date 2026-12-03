import { useCallback, useContext } from "react";

import { AuthContext } from "@/context/AuthContext";
import { isValidPassword } from "@/lib/auth";

/**
 * Auth hook. The context only holds state, so the actions live here:
 * `login` applies the password rule and `logout` clears the flag.
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  const { isAuthenticated, setIsAuthenticated } = context;

  const login = useCallback(
    (password: string) => {
      const isValid = isValidPassword(password);

      if (isValid) {
        setIsAuthenticated(true);
      }

      return isValid;
    },
    [setIsAuthenticated],
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, [setIsAuthenticated]);

  return { isAuthenticated, login, logout };
}
