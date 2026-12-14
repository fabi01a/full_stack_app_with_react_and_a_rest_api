import { Link, useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import UserContext from '../context/UserContext';

// Allows course owners to update an existing course
const UpdateCourse = () => {

    // Retrieve the course ID and initialize navigation
    const { id } = useParams();
    const navigate = useNavigate();

    // Access user information and authentication credentials
    const { authenticatedUser, authCredentials } = useContext(UserContext);

    // Store the existing course information
    const [course, setCourse] = useState(null);

    // Manage course form inputs and validation errors
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [estimatedTime, setEstimatedTime] = useState("");
    const [materialsNeeded, setMaterialsNeeded] = useState("");
    const [errors, setErrors] = useState([]);
    const [fetchError, setFetchError] = useState("");

    // Fetch course details when the component mounts or the course ID changes
    useEffect(() => {
        const url = `http://localhost:5000/api/courses/${id}`;

        setCourse(null);
        setFetchError("");

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to retrieve course.");
                }
                return response.json();
            })
            .then(data => {
                // Store course details and populate the form fields
                setCourse(data);
                setTitle(data.title);
                setDescription(data.description);
                setEstimatedTime(data.estimatedTime || "");
                setMaterialsNeeded(data.materialsNeeded || "");
            })
            .catch(error => {
                console.error(error);
                setFetchError("Unable to load course. Please try again.");
            });
    }, [id]);

    // Handle form submission and update the existing course
    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrors([]);

        // Prevent unauthenticated users from updating a course
        if (!authenticatedUser || !authCredentials) {
            setErrors(["You must sign in to update a course."]);
            return;
        }

        // Prevent users from updating courses they do not own
        if (authenticatedUser.id !== course.userId) {
            setErrors(["You do not have permission to update this course."]);
            return;
        }

        // Build an object containing the updated course information
        const updatedCourse = {
            title,
            description,
            estimatedTime,
            materialsNeeded
        };

        try {
            // Send an authenticated PUT request to update the course
            const response = await fetch(
                `http://localhost:5000/api/courses/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Basic ${authCredentials}`
                    },
                    body: JSON.stringify(updatedCourse)
                }
            );

            // Handle successful updates or validation errors
            if (response.status === 204) {
                navigate(`/courses/${id}`);
            } else if (response.status === 400) {
                const data = await response.json();
                setErrors(data.errors);
            } else if (response.status === 404) {
                setErrors(["Course not found."]);
            } else {
                setErrors(["Unable to update course. Please try again."]);
            }

        } catch (error) {
            // Handle network or server connection errors
            console.error(error);
            setErrors(["Something went wrong. Please try again."]);
        }
    };

    // Display an error if the course cannot be retrieved
    if (fetchError) {
        return <p>{fetchError}</p>;
    }

    // Display a loading message while retrieving course details
    if (!course) {
        return <p>Loading...</p>;
    }

    return (
        <main>
            <div className="wrap">
                <h2>Update Course</h2>

                {/* Display validation errors returned by the API */}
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

                {/* Form for updating existing course information */}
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

                            {/* Display the existing course owner's name */}
                            <p>By {course.User.firstName} {course.User.lastName}</p>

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

                    {/* Submit changes or return to the course detail page */}
                    <button className="button" type="submit">
                        Update Course
                    </button>

                    <Link className="button button-secondary" to={`/courses/${id}`}>
                        Cancel
                    </Link>
                </form>
            </div>
        </main>
    );
};

export default UpdateCourse;