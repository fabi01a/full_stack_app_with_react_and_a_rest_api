import { useContext } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import UserContext from '../context/UserContext';

// Protect routes that require user authentication
const PrivateRoute = () => {

    // Access the authenticated user's information
    const { authenticatedUser } = useContext(UserContext);

    // Allow authenticated users to access protected routes
    // Redirect unauthenticated users to the sign-in page
    return authenticatedUser
        ? <Outlet />
        : <Navigate to="/signin" replace />;
};

export default PrivateRoute;