import { ListTodo, LockKeyhole } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { DEMO_PASSWORD } from "@/lib/auth";

interface LoginLocationState {
  from?: string;
}

const LoginPage = () => {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const state = location.state as LoginLocationState | null;
  const from =
    typeof state?.from === "string" && state.from.startsWith("/")
      ? state.from
      : "/tasks";

  // Visiting /login while signed in should not show the form again.
  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!password) {
      setError("Enter the password to continue.");
      return;
    }

    if (!login(password)) {
      setError("Incorrect password. Try again.");
      setPassword("");
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
            <ListTodo className="size-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="text-sm text-muted-foreground">
            Sign in to keep working on your tasks.
          </p>
        </div>

        <Card size="sm" className="shadow-md">
          <CardHeader className="border-b bg-muted/30">
            <CardTitle>Enter password</CardTitle>
            <CardDescription className="text-xs">
              This demo uses one shared password.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Field data-invalid={Boolean(error)}>
                <FieldLabel htmlFor="password" className="gap-1.5">
                  <LockKeyhole className="size-3.5 text-muted-foreground" />
                  Password
                </FieldLabel>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError(null);
                  }}
                  placeholder="Enter the demo password"
                  autoComplete="current-password"
                  autoFocus
                  aria-invalid={Boolean(error)}
                />
                <div className="min-h-4 text-xs" aria-live="polite">
                  {error ? (
                    <p className="text-destructive">{error}</p>
                  ) : (
                    <p className="text-muted-foreground">
                      Demo password:{" "}
                      <code className="font-mono">{DEMO_PASSWORD}</code>
                    </p>
                  )}
                </div>
              </Field>

              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Front-end only demo — not real authentication.
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
