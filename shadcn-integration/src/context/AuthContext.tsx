import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { useLocalStorage } from "@/hooks/useLocalStorage";

const AUTH_STORAGE_KEY = "taskflow-auth";

interface AuthContextValue {
  isAuthenticated: boolean;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Only the boolean is persisted. Never store the password itself.
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage<boolean>(
    AUTH_STORAGE_KEY,
    false,
  );

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}
