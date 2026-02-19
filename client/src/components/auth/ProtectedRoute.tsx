import { Navigate, Outlet } from 'react-router-dom';

// Simulated Auth Hook (In real app, this comes from auth context/store)
const useAuth = () => {
    // Mocking a logged-in user with specific role
    // Change 'role' to 'subscriber', 'pop', 'admin', 'regulator' to test
    return {
        isAuthenticated: true,
        user: {
            id: '123',
            name: 'Demo User',
            role: 'admin' // Default to admin for demo visibility
        }
    };
};

interface ProtectedRouteProps {
    allowedRoles: string[];
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <div className="p-8 text-center text-error">Access Denied: You do not have permission to view this page.</div>;
    }

    return <Outlet />;
};
