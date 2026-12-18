import { createBrowserRouter, Navigate } from "react-router";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AppLayout from "@/layouts/AppLayout";
import AnalyticsPage from "@/pages/AnalyticsPage";
import AuthPage from "@/pages/AuthPage";
import NewTaskPage from "@/pages/NewTaskPage";
import RouteErrorPage from "@/pages/RouteErrorPage";
import TaskDetailPage from "@/pages/TaskDetailPage";
import TasksPage from "@/pages/TasksPage";
import EditTaskPage from "./pages/EditTaskPage";

export const router = createBrowserRouter([
  {
    // Catches render/loader errors from any route below.
    errorElement: <RouteErrorPage />,
    children: [
      // Public: the only route that does not require the password.
      { path: "/register", element: <AuthPage type="register" /> },
      { path: "/login", element: <AuthPage type="login" /> },

      {
        path: "/",
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              { index: true, element: <Navigate to="/tasks" replace /> },
              { path: "tasks", element: <TasksPage /> },
              { path: "tasks/new", element: <NewTaskPage /> },
              { path: "task/:id", element: <TaskDetailPage /> },
              { path: "task/:id/edit", element: <EditTaskPage /> },
              { path: "analytics", element: <AnalyticsPage /> },
            ],
          },
        ],
      },
    ],
  },
]);
