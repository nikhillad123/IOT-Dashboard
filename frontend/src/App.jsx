import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Home from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import AdminPage from "./pages/AdminPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Homepage (for now blank or simple) */}
        <Route 
          path="/" 
          element={<Home />} 
        />

        {/* Login */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage /> {/* we use public routes here because if user is already logged in then it prevents user from seeing login page again */}
            </PublicRoute>
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage /> {/* we use protected routes here because if user is not logged in then we prevent it from seeing dashboard and sent him to loginpage */}
            </ProtectedRoute>
          }
        />

        {/* register */}
        <Route 
          path="/register" 
          element={<RegisterPage />} 
        />

        {/* admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;