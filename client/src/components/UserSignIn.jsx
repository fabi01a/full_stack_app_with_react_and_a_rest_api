import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import UserContext from '../context/UserContext.jsx';

// Allows existing users to sign in to the application
const UserSignIn = () => {

    // Acccess the signIn method from global context
    const { signIn } = useContext(UserContext);
    const navigate = useNavigate();

    // Manage form inputs and error messages
    const [emailAddress, setEmailAddress] = useState("");
    const [ password, setPassword] = useState("");
    const [ error, setError ] = useState("");

    // Handle form submission and authenticate the user
    const handleSubmit = async (event) => {
        
        // Prevent the default page refresh and clear previous errors
        event.preventDefault();
        setError("");

        try {
            // Authenticate the user using the submitted credentials
            const user = await signIn(emailAddress, password);
            
            // Redirect to the homepage upon successful authentication
            if (user) {
                navigate("/");
            } else {
                // Display an error message for invalid credentials
                setError("Invalid email address or password");
            }
        } catch (err) {
            // Handle unexpected server or network errors
            console.error(err);
            setError("Something went wrong. Please try again.")
        }
    };

    return (
        <main>
            <div className="form--centered">
                <h2>Sign In</h2>
                
                {/* Sign in form with controlled inputs */}
                <form onSubmit={handleSubmit}>
                    <label htmlFor="emailAddress">Email Address</label>
                    <input 
                        id="emailAddress" 
                        name="emailAddress" 
                        type="email"
                        value={emailAddress}
                        onChange={event => setEmailAddress(event.target.value)} />
                    
                    <label htmlFor="password">Password</label>
                    <input 
                        id="password" 
                        name="password" 
                        type="password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}/>
                    
                    <button className="button" type="submit">Sign In</button>
                    
                    {/* Display an error message if authentication fails */}
                    {error && <p>{error}</p>}
                    
                    <Link className="button button-secondary" to="/">Cancel</Link>
                </form>
                <p>Don't have a user account? Click here to <Link to="/signup">sign up</Link>!</p>
            </div>
        </main>
    );
};

export default UserSignIn;