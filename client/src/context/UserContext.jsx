import { createContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [authenticatedUser, setAuthenticatedUser] = useState(null);
    const signIn = async (emailAddress, password) => {
        const credentials = btoa(`${emailAddress}:${password}`);

        const response = await fetch("http://localhost:5000/api/users", {
            method: "GET",
            headers: {
                Authorization: `Basic ${credentials}`
            }
        });

        if (response.ok) {
            const user = await response.json();
            setAuthenticatedUser(user);
            return user;
        } else if (response.status === 401) {
            return null;
        } else {
            throw new Error("Something went wrong");
        }
    };

    const signOut = () => {
        setAuthenticatedUser(null);
    };

    return (
        <UserContext.Provider value={{ authenticatedUser, signIn, signOut }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContext;