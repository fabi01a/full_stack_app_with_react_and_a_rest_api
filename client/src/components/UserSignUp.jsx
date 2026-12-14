import { Link, useNavigate } from 'react-router-dom';
import { useState, useContext } from 'react';
import UserContext from '../context/UserContext.jsx';

const UserSignUp = () => {
    const { signIn } = useContext(UserContext);
    const navigate = useNavigate();
    
    const [ firstName, setFirstName ] = useState("");
    const [ lastName, setLastName ] = useState("");
    const [ emailAddress, setEmailAddress ] = useState("");
    const [ password, setPassword] = useState("");
    const [ errors, setErrors ] = useState([]);
    
    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrors([]);
        
        const newUser = {
            firstName,
            lastName,
            emailAddress,
            password
        };

        const response = await fetch("http://localhost:5000/api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });

        if (response.status === 201) {
            const user = await signIn(emailAddress, password);

            if (user) {
                navigate("/");
            } else {
                setErrors(["Account created, but automatic sign in failed."]);
            }
        } else if (response.status === 400) {
            const data = await response.json();
            setErrors(data.errors);
        }
    };

    return (
        <main>
            <div className="form--centered">
                <h2>Sign Up</h2>

                {errors.length > 0 && (
                    <div className="validation--errors">
                        <h3>Validation Errors</h3>
                        <ul>
                            {errors.map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    </div>
                )}
                
                <form onSubmit={handleSubmit}>
                    <label htmlFor="firstName">First Name</label>
                    <input 
                        id="firstName" 
                        name="firstName" 
                        type="text" 
                        value={firstName}
                        onChange={event => setFirstName(event.target.value)}
                    />
                    
                    <label htmlFor="lastName">Last Name</label>
                    <input 
                        id="lastName" 
                        name="lastName" 
                        type="text" 
                        value={lastName}
                        onChange={event => setLastName(event.target.value)}
                        />
                    
                    <label htmlFor="emailAddress">Email Address</label>
                    <input 
                        id="emailAddress" 
                        name="emailAddress" 
                        type="email" 
                        value={emailAddress}
                        onChange={event => setEmailAddress(event.target.value)}
                        />
                    
                    <label htmlFor="password">Password</label>
                    <input 
                        id="password" 
                        name="password" 
                        type="password" 
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        />
                    
                    <button className="button" type="submit">Sign Up</button>
                    <Link className="button button-secondary" to="/">Cancel</Link>
                </form>
                <p>Already have a user account? Click here to <Link to="/signin">sign in</Link>!</p>
            </div>
        </main>
    );
};

export default UserSignUp;