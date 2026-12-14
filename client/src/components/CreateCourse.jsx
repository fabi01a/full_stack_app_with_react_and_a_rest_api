import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import UserContext from '../context/UserContext';


// Allows users to create a new course
const CreateCourse = () => {

    // Access user information and credentials for authenticated API requests
    const { authenticatedUser, authCredentials } = useContext(UserContext);

    // Manage course forms and validation errors
    const [ title, setTitle ] = useState("");
    const [ description, setDescription ] = useState("");
    const [ estimatedTime, setEstimatedTime ] = useState("");
    const [ materialsNeeded, setMaterialsNeeded ] = useState("");
    const [ errors, setErrors ] = useState([]);

    // Handle form submission and create a new course
    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrors([]);

        // Prevent authenticated users from submitting a course
        if ( !authenticatedUser || !authCredentials) {
            setErrors(["You must sign in to create a course"]);
            return;
        }

        //Build a new course object using the submitted form data
        const newCourse = {
            userId: authenticatedUser.id,
            title,
            description,
            estimatedTime,
            materialsNeeded
        };
    };

    return (
        <main>
            <div className="wrap">
                <h2>Create Course</h2>

                {/* Conditionally display validation errors returned by the API */}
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

                {/* Form for collecting new course information */}
                <form onSubmit={handleSubmit}>
                    <div className="main--flex">
                        <div>
                            {/* Collect required course information */}
                            <label htmlFor="courseTitle">Course Title</label>
                            <input 
                                id="courseTitle" 
                                name="courseTitle" 
                                type="text"
                                value={title}
                                onChange={event => setTitle(event.target.value)} 
                            />

                            {/* Display the authenticated user as the course owner */}
                            {authenticatedUser && (
                                <p>By {authenticatedUser.firstName} {authenticatedUser.lastName}</p>
                            )}

                            <label htmlFor="courseDescription">Course Description</label>
                            <textarea 
                                id="courseDescription" 
                                name="courseDescription"
                                value={description}
                                onChange={event => setDescription(event.target.value)}
                            />
                        </div>
                        
                        <div>
                            {/* Collect optional course information */}
                            <label htmlFor="estimatedTime">Estimated Time</label>
                            <input 
                                id="estimatedTime" 
                                name="estimatedTime" 
                                type="text" 
                                value={estimatedTime}
                                onChange={event => setEstimatedTime(event.target.value)}
                            />

                            <label htmlFor="materialsNeeded">Materials Needed</label>
                            <textarea 
                                id="materialsNeeded" 
                                name="materialsNeeded"
                                value={materialsNeeded}
                                onChange={event => setMaterialsNeeded(event.target.value)}
                            />
                        </div>
                    </div>

                    {/* Submit the form or return to the course listing */}
                    <button className="button" type="submit">Create Course</button>
                    <Link className="button button-secondary" to="/">Cancel </Link>
                </form>
            </div>
        </main>
    );
};

export default CreateCourse;