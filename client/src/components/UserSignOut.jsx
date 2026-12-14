import { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import UserContext from '../context/UserContext.jsx';

const UserSignOut = () => {
    const { signOut } = useContext(UserContext);

    useEffect(() => {
        signOut();
    }, [signOut]);

    return <Navigate to="/" replace />;
};

export default UserSignOut;