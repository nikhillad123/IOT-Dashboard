// import { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";

// function ProtectedRoute({ children }) {

//     const [loading, setLoading] = useState(true);
//     const [isAuthenticated, setIsAuthenticated] = useState(false);

//     useEffect(function () {

//         async function checkAuth() {
//             try {
//                 const response = await fetch("http://localhost:3000/api/auth/me", {
//                     credentials: "include"
//                 });

//                 if (response.ok) {
//                     setIsAuthenticated(true);
//                 } else {
//                     setIsAuthenticated(false);
//                 }

//             } catch (error) {
//                 setIsAuthenticated(false);
//             } finally {
//                 setLoading(false);
//             }
//         }

//         checkAuth();

//     }, []);

//     if (loading) {
//         return <h2>Checking authentication...</h2>;
//     }

//     if (!isAuthenticated) {
//         return <Navigate to="/login" />;
//     }

//     return children;
// }

// export default ProtectedRoute;

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useAuth();

  // Not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Role check (only if requiredRole is passed)
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default ProtectedRoute;