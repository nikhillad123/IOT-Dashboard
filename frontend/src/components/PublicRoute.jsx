import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

function PublicRoute({ children }) {

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(function () {

        async function checkAuth() {
            try {
                const response = await fetch("http://localhost:3000/api/auth/me", {
                    credentials: "include"
                });

                if (response.ok) {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }

            } catch (error) {
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        }

        checkAuth();

    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    // Key logic
    if (isAuthenticated) {
        return <Navigate to="/dashboard" />;
    }

    return children;
}

export default PublicRoute;