import { ArrowLeft, RotateCcw, TriangleAlert } from "lucide-react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

import { Button } from "@/components/ui/button";

function describeError(error: unknown) {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return {
        title: "Page not found",
        message: "The page you were looking for doesn't exist.",
      };
    }

    return {
      title: "Something went wrong",
      message:
        error.statusText || `Request failed with status ${error.status}.`,
    };
  }

  if (error instanceof Error) {
    return { title: "Something went wrong", message: error.message };
  }

  return {
    title: "Something went wrong",
    message: "An unexpected error occurred.",
  };
}

const RouteErrorPage = () => {
  const error = useRouteError();
  const { title, message } = describeError(error);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background px-4 text-center text-foreground">
      <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlert className="size-6" />
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button nativeButton={false} render={<Link to="/tasks" />}>
          <ArrowLeft className="size-4" />
          Back to tasks
        </Button>
        <Button variant="outline" onClick={() => window.location.reload()}>
          <RotateCcw className="size-4" />
          Try again
        </Button>
      </div>
    </main>
  );
};

export default RouteErrorPage;
