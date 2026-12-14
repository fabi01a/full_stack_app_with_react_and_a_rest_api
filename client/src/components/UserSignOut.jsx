import { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import UserContext from '../context/UserContext.jsx';

// Signs out the authenticated user and redirects to the homepage
const UserSignOut = () => {
    
    // Access the signOut method from global context
    const { signOut } = useContext(UserContext);

    // Clear the authenticated user's information when the component mounts
    useEffect(() => {
        signOut();
    }, [signOut]);

    // Redirect to the homepage and replace the sign-out entry in browser history
    return <Navigate to="/" replace />;
};

export default UserSignOut;