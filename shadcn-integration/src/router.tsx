import { createBrowserRouter, Navigate } from "react-router";

import AppLayout from "@/layouts/AppLayout";
import AnalyticsPage from "@/pages/AnalyticsPage";
import CompletedPage from "@/pages/CompletedPage";
import NotFoundPage from "@/pages/NotFoundPage";
import TodoPage from "@/pages/TodoPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/tasks" replace /> },
      { path: "tasks", element: <TodoPage /> },
      { path: "completed", element: <CompletedPage /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
