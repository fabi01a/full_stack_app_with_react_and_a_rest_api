import { Link } from 'react-router-dom';
import { useContext } from 'react';
import UserContext from '../context/UserContext';

// Displays the applicaton header and navigation based on authentication status
const Header = () => {
    
    // Access the authenticated user's information from global context
    const { authenticatedUser } = useContext(UserContext);

    return (
        <header>
            <div className="wrap header--flex">
                <h1 className="header--logo">
                    <Link to="/">Courses</Link>
                </h1>
                <nav>
                    {/* Conditionallu render navigation based on authentication status */}
                    {authenticatedUser ? (
                        
                        // Display welcome message and sign out link for authenticated users
                        <ul className="header--signedin">
                            <li>
                                Welcome, {authenticatedUser.firstName} {authenticatedUser.lastName}!
                            </li>
                            <li><Link to="/signout">Sign Out</Link></li>
                        </ul>
                    ) : (
                        // Display sign up and sign in links for unauthenticated users
                        <ul className="header--signedout">
                            <li><Link to="/signup">Sign Up</Link></li>
                            <li><Link to="/signin">Sign In</Link></li>
                        </ul>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;