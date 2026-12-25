import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

import Team from "../pages/team/Team";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import ProjectDetails from "../pages/ProjectDetails/ProjectDetails";
import TaskOverview from "../pages/TaskOverview/TaskOverview";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import useAuth from "../hooks/useAuth";

function PlaceholderPage({ title }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>

      <p className="mt-2 text-sm text-gray-500">
        This section is routed from the sidebar.
      </p>
    </div>
  );
}

function AppRoutes() {
  const { restoreAuthSession, isLoggedIn, loading } = useAuth();

  useEffect(() => {
    restoreAuthSession();
  }, []);

  if (loading) {
    return null;
  }

  return (
    <Routes>
      {/* Root Route */}
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Login Route */}
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/leads" element={<PlaceholderPage title="Leads" />} />

        <Route path="/projects" element={<Dashboard />} />

        <Route path="/projects/:projectId" element={<ProjectDetails />} />

        <Route path="/projects/:projectId/tasks/:taskId" element={<TaskOverview />} />

        <Route path="/clients" element={<PlaceholderPage title="Clients" />} />

        <Route path="/team" element={<Team />} />

        <Route path="/doc" element={<PlaceholderPage title="Doc" />} />
      </Route>

      {/* Unknown Route */}
      <Route
        path="*"
        element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />}
      />
    </Routes>
  );
}

export default AppRoutes;
