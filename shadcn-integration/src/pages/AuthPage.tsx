
import { ListTodo, LockKeyhole, Mail, User2 } from "lucide-react";
import { useEffect, useState, type SubmitEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import {
  type AuthFormValues,
  loginSchema,
  registerSchema,
} from "@/schemas/auth";

interface AuthLocationState {
  from?: string;
}

interface AuthProps {
  type: "register" | "login";
}

interface FieldErrors {
  username?: string;
  email?: string;
  password?: string;
}

const AuthPage = ({ type }: AuthProps) => {
  const { isAuthenticated, register, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [authData, setAuthData] = useState<AuthFormValues>({
    username: "",
    password: "",
    email: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
  setAuthData({
    username: "",
    email: "",
    password: "",
  });

  setFieldErrors({});
  setError(null);
}, [type]);

  const state = location.state as AuthLocationState | null;

  const from =
    typeof state?.from === "string" && state.from.startsWith("/")
      ? state.from
      : "/tasks";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError(null);
    setFieldErrors({});

    try {
      setIsLoading(true);

      if (type === "register") {
        const result = registerSchema.safeParse(authData);

        if (!result.success) {
          const errors = result.error.flatten().fieldErrors;

          setFieldErrors({
            username: errors.username?.[0],
            email: errors.email?.[0],
            password: errors.password?.[0],
          });

          return;
        }

        await register(result.data);
      } else {
        const result = loginSchema.safeParse(authData);

        if (!result.success) {
          const errors = result.error.flatten().fieldErrors;

          setFieldErrors({
            email: errors.email?.[0],
            password: errors.password?.[0],
          });

          return;
        }

        await login(result.data);
      }

      navigate(from, { replace: true });
    } catch (error) {
      if (error instanceof Error) {
        const apiError = error as Error & {
          errors?: FieldErrors | null;
        };

        if (apiError.errors) {
          setFieldErrors(apiError.errors);
        } else {
          setError(apiError.message);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <div className="w-full max-w-sm">
        <Card size="sm" className="shadow-md">
          <div className="flex flex-col items-center gap-1 text-center mt-1.5">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
              <ListTodo className="size-6" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              {type === "register" ? "Create Account" : "Welcome back"}
            </h1>

            {error ? (
              <p className="text-destructive">{error}</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {type === "register"
                  ? "Create an account to keep track of your tasks."
                  : "Sign In to keep working with your daily tasks."}
              </p>
            )}
          </div>

          <CardContent className="mx-2">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {type === "register" && (
                <Field
                  data-invalid={Boolean(fieldErrors.username)}
                  className="gap-0.5"
                >
                  <FieldLabel htmlFor="username" className="gap-1.5 p-0.5">
                    <User2 className="size-3.5 text-muted-foreground" />
                    <span>Username</span>
                  </FieldLabel>

                  <Input
                    id="username"
                    type="text"
                    value={authData.username}
                    onChange={(event) => {
                      setAuthData({
                        ...authData,
                        username: event.target.value,
                      });

                      setFieldErrors((prev) => ({
                        ...prev,
                        username: undefined,
                      }));

                      setError(null);
                    }}
                    placeholder="John Doe"
                    autoFocus
                    aria-invalid={Boolean(fieldErrors.username)}
                  />

                  {fieldErrors.username && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.username}
                    </p>
                  )}
                </Field>
              )}

              <Field
                data-invalid={Boolean(fieldErrors.email)}
                className="gap-0.5"
              >
                <FieldLabel htmlFor="email" className="gap-1.5 p-0.5">
                  <Mail className="size-3.5 text-muted-foreground" />
                  <span>Email</span>
                </FieldLabel>

                <Input
                  id="email"
                  type="email"
                  value={authData.email}
                  onChange={(event) => {
                    setAuthData({
                      ...authData,
                      email: event.target.value,
                    });

                    setFieldErrors((prev) => ({
                      ...prev,
                      email: undefined,
                    }));

                    setError(null);
                  }}
                  placeholder="john@gmail.com"
                  autoFocus={type === "login"}
                  aria-invalid={Boolean(fieldErrors.email)}
                />

                {fieldErrors.email && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.email}
                  </p>
                )}
              </Field>

              <Field
                data-invalid={Boolean(fieldErrors.password)}
                className="gap-0.5"
              >
                <FieldLabel htmlFor="password" className="gap-1.5 p-0.5">
                  <LockKeyhole className="size-3.5 text-muted-foreground" />
                  <span>Password</span>
                </FieldLabel>

                <Input
                  id="password"
                  type="password"
                  value={authData.password}
                  onChange={(event) => {
                    setAuthData({
                      ...authData,
                      password: event.target.value,
                    });

                    setFieldErrors((prev) => ({
                      ...prev,
                      password: undefined,
                    }));

                    setError(null);
                  }}
                  placeholder="**********"
                  aria-invalid={Boolean(fieldErrors.password)}
                />

                {fieldErrors.password && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.password}
                  </p>
                )}
              </Field>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading
                  ? "Please wait..."
                  : type === "register"
                    ? "Sign Up"
                    : "Sign In"}
              </Button>
            </form>

            <div className="w-full flex justify-center my-2">
              {type === "register" ? (
                <p>
                  Already have an account?{" "}
                  <Link to="/login" className="text-primary underline">
                    Sign In
                  </Link>
                </p>
              ) : (
                <p>
                  Don't have an account?{" "}
                  <Link to="/register" className="text-primary underline">
                    Sign Up
                  </Link>
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default AuthPage;
