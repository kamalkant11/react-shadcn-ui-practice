import { Link } from "react-router";

import { Button } from "@/components/ui/button";

const AnalyticsPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          This route is ready. The summary cards arrive in Step 6.
        </p>
      </header>

      <Button
        nativeButton={false}
        render={<Link to="/tasks" />}
        variant="outline"
        className="w-fit"
      >
        Back to all tasks
      </Button>
    </main>
  );
};

export default AnalyticsPage;
