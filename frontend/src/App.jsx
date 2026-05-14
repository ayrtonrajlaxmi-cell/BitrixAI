import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import LoginPage
from "./pages/LoginPage";

import DashboardPage
from "./pages/DashboardPage";

import ProtectedRoute
from "./routes/ProtectedRoute";

import {
  AuthProvider
} from "./context/AuthContext";

export default function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={<LoginPage />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>

                <DashboardPage />

              </ProtectedRoute>
            }
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  );

}