import type {
  RegisterFormValues,
  LoginFormValues,
} from "@/schemas/auth";


const BASE_URL = `${import.meta.env.VITE_API_URL}/auth`;

interface AuthResponse {
  token: string;
}

interface ApiError {
  status: number;
  message: string;
  errors: Record<string, string> | null;
}

async function handleAuthResponse(response: Response): Promise<AuthResponse> {
  const data = await response.json();

  if (!response.ok) {
    const errorData = data as ApiError;

    const error = new Error(errorData.message || "Authentication failed");

    Object.assign(error, {
      status: errorData.status,
      errors: errorData.errors,
    });

    throw error;
  }
  return data as AuthResponse;
}

export async function registerUserApi(
  authData: RegisterFormValues,
): Promise<AuthResponse> {
  const response = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authData),
  });

  return handleAuthResponse(response);
}

export async function loginUserApi(
  authData: LoginFormValues,
): Promise<AuthResponse> {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authData),
  });

  return handleAuthResponse(response);
}
