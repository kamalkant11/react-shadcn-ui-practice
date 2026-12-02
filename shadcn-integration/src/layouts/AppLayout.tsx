import { BarChart3, CheckCircle2, ListTodo } from "lucide-react";
import { NavLink, Outlet } from "react-router";
import { cn } from "cn";

const navItems = [
  { to: "/tasks", label: "All Tasks", icon: ListTodo },
  { to: "/completed", label: "Completed", icon: CheckCircle2 },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <span className="text-xl font-bold tracking-tight">TaskFlow</span>

          <nav className="flex items-center gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
                    isActive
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
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default AppLayout;
