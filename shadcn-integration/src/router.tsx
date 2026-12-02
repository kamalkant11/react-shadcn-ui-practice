import { createBrowserRouter, Navigate } from "react-router";

import AppLayout from "@/layouts/AppLayout";
import AnalyticsPage from "@/pages/AnalyticsPage";
import NewTaskPage from "@/pages/NewTaskPage";
import NotFoundPage from "@/pages/NotFoundPage";
import TaskDetailPage from "@/pages/TaskDetailPage";
import TasksPage from "@/pages/TasksPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/tasks" replace /> },
      { path: "tasks", element: <TasksPage /> },
      { path: "tasks/new", element: <NewTaskPage /> },
      { path: "task/:id", element: <TaskDetailPage /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
