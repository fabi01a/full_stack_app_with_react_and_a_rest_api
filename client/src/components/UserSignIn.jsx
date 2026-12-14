import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import UserContext from '../context/UserContext.jsx';

const UserSignIn = () => {
    const { signIn } = useContext(UserContext);
    const navigate = useNavigate();

    const [emailAddress, setEmailAddress] = useState("");
    const [ password, setPassword] = useState("");
    const [ error, setError ] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        try {
            const user = await signIn(emailAddress, password);
            if (user) {
                navigate("/");
            } else {
                setError("Invalid email address or password");
            }
        } catch (err) {
            console.error(err);
            setError("Something went wrong. Please try again.")
        }
    };

    return (
        <main>
            <div className="form--centered">
                <h2>Sign In</h2>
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
                    {error && <p>{error}</p>}
                    <Link className="button button-secondary" to="/">Cancel</Link>
                </form>
                <p>Don't have a user account? Click here to <Link to="/signup">sign up</Link>!</p>
            </div>
        </main>
    );
};

export default UserSignIn;