import { BarChart3, ListTodo, LogOut, Plus } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { to: "/tasks", label: "All Tasks", icon: ListTodo },
  { to: "/tasks/new", label: "New Task", icon: Plus },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

const AppLayout = () => {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const isTaskDetail = pathname.startsWith("/task/");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <span className="text-3xl font-bold tracking-tight">TaskFlow</span>

          <div className="flex items-center gap-1">
            <nav className="flex items-center gap-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({ isActive }) =>
                    cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
                      isActive || (to === "/tasks" && isTaskDetail)
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )
                  }
                >
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{label}</span>
                </NavLink>
              ))}
            </nav>

            <span aria-hidden className="mx-1 h-5 w-px bg-border" />

            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              aria-label="Sign out"
              className="gap-1.5 text-muted-foreground"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default AppLayout;
