import { Link } from "react-router";

import { Button } from "@/components/ui/button";

const CompletedPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Completed tasks</h1>
        <p className="text-sm text-muted-foreground">
          This route is ready. We&apos;ll move the completed list here in Step 3.
        </p>
      </header>

      <Button render={<Link to="/tasks" />} variant="outline" className="w-fit">
        Back to all tasks
      </Button>
    </main>
  );
};

export default CompletedPage;
