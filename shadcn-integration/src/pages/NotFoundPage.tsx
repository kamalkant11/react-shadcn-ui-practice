import { Link } from "react-router";

import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center gap-3 px-4 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        That URL doesn&apos;t exist in this app yet.
      </p>

      <Button nativeButton={false} render={<Link to="/tasks" />} className="mt-2">
        Back to all tasks
      </Button>
    </main>
  );
};

export default NotFoundPage;
