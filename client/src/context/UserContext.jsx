import { createContext, useState } from 'react';

// Create a context to manage global user authentication
const UserContext = createContext();

// Provide authentication state and methods to child components
export const UserProvider = ({ children }) => {
    
    // Store the authenticated user's information
    const [authenticatedUser, setAuthenticatedUser] = useState(null);
    
    // Store encoded credentials for authenticated API requests
    const [authCredentials, setAuthCredentials] = useState(null);

    // Authenticate the user using their email address and password
    const signIn = async (emailAddress, password) => {
        
        // Encode user credentials in Base64 for Basic Authentication
        const credentials = btoa(`${emailAddress}:${password}`);

        // Send an authenticated GET request to the REST API
        const response = await fetch("http://localhost:5000/api/users", {
            method: "GET",
            headers: {
                Authorization: `Basic ${credentials}`
            }
        });

        // Store and return the user's information upon successful authentication
        if (response.ok) {
            const user = await response.json();
            setAuthenticatedUser(user);
            setAuthCredentials(credentials);
            return user;
        } else if (response.status === 401) {
            return null;
        } else {
            // Throw an error for unexpected API responses
            throw new Error("Something went wrong");
        }
    };

    // Clear user information and credentials upon sign out
    const signOut = () => {
        setAuthenticatedUser(null);
        setAuthCredentials(null);
    };

    // Share authentication state and methods with child components
    return (
        <UserContext.Provider value={{ 
            authenticatedUser, 
            authCredentials,
            signIn, 
            signOut 
        }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContext;