import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { useLocalStorage } from "@/hooks/useLocalStorage";

const AUTH_STORAGE_KEY = "taskflow-auth";

interface AuthContextValue {
  token: string | null;
  setToken: Dispatch<SetStateAction<string | null>>;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
   const [token, setToken] = useLocalStorage<string | null>(
    AUTH_STORAGE_KEY,
    null,
  );

   const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider value={{ token, setToken, isAuthenticated}}>
      {children}
    </AuthContext.Provider>
  );
}
