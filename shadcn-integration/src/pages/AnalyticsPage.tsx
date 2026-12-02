import { CheckCircle2, CircleDot, ListTodo } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTodos } from "@/hooks/useTodos";

const AnalyticsPage = () => {
  const { totalCount, activeCount, completedCount, loading, error } =
    useTodos();

  const stats = [
    { label: "Total", value: totalCount, icon: ListTodo },
    { label: "Active", value: activeCount, icon: CircleDot },
    { label: "Completed", value: completedCount, icon: CheckCircle2 },
  ];

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-5 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          A quick count of everything on your list.
        </p>
      </header>

      {error ? (
        <div className="rounded-xl border border-destructive/30 p-6 text-center">
          <p className="text-sm text-destructive">{error}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Something went wrong. Please try again.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <Card key={label}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Icon className="size-4" />
                  {label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold tracking-tight">
                  {loading ? "—" : value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Button
        nativeButton={false}
        render={<Link to="/tasks" />}
        variant="secondary"
        className="w-fit"
      >
        Back to all tasks
      </Button>
    </main>
  );
};

export default AnalyticsPage;
