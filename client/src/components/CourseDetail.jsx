import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import ReactMarkdown from 'react-markdown';
import UserContext from '../context/UserContext';

// Displays detailed information about an individual course
const CourseDetail = () => {

    // Retrieve the course ID from the URL parameters
    const { id } = useParams();

    // Navigate users after successful course deletion
    const navigate = useNavigate();

    // Access user information and authentication credentials
    const { authenticatedUser, authCredentials } = useContext(UserContext);

    // Store course deletion errors
    const [deleteError, setDeleteError] = useState("");
    
    // store the selected course retrieved from the REST API
    const [ course, setCourse ] = useState(null);

    // Fetch course details when the component mounts or the course ID changes
    useEffect(() => {
        const url = `http://localhost:5000/api/courses/${id}`;    
        
        fetch(url)
            .then(response => {
                return response.json()
            })
            .then(data => {
                // Update state with the retrieved course details
                setCourse(data);
            })
    }, [id]);

    // Handle deletion of an existing course
    const handleDelete = async () => {
        setDeleteError("");

        // Prevent unauthenticated users from deleting courses
        if (!authenticatedUser || !authCredentials) {
            setDeleteError("You must sign in to delete a course.");
            return;
        }

        // Prevent users from deleting courses they do not own
        if (authenticatedUser.id !== course.userId) {
            setDeleteError("You do not have permission to delete this course.");
            return;
        }

        // Confirm deletion before permanently removing the course
        const confirmed = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmed) {
            return;
        }

        try {
            // Send an authenticated DELETE request to the API
            const response = await fetch(
                `http://localhost:5000/api/courses/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Basic ${authCredentials}`
                    }
                }
            );

            // Redirect to the course directory after successful deletion
            if (response.status === 204) {
                navigate("/");
            } else {
                setDeleteError("Unable to delete course. Please try again.");
            }

        } catch (error) {
            // Handle network or server connection errors
            console.error(error);
            setDeleteError("Something went wrong. Please try again.");
        }
    };

    // Display a loading message until course data is available
    if(!course) {
        return <p>Loading...</p>;
    }
    
    // Determine whether the authenticated user owns the course
    const isOwner = authenticatedUser && authenticatedUser.id === course.userId;

    return (
        <main>
            {/* Provide course management and navigation options */}
            <div className="actions--bar">
                <div className="wrap">
                {/* Only display course management buttons to the course owner */}
                        {isOwner && (
                            <>
                            <Link className="button" to={`/courses/${id}/update`}>
                                Update Course
                            </Link>

                            <button
                                className="button"
                                type="button"
                                onClick={handleDelete}
                            >
                                Delete Course
                            </button>   
                        </>
                    )}

                    {/* Allow all users to return to the course directory */}
                    <Link className="button button-secondary" to="/">
                        Return to List
                    </Link>
                </div>
            </div>
            
            <div className="wrap">
                <h2>Course Detail</h2>
                 {/* Display course deletion errors */}
                {deleteError && (
                    <div className="validation--errors">
                        <p>{deleteError}</p>
                    </div>
                )}

                <form>
                    <div className="main--flex">
                        <div>
                            {/* Render the course description using Markdown */}
                            <h3 className="course--detail--title">Course</h3>
                            <h4 className="course--name">{course.title}</h4>
                            <p>By {course.User.firstName} {course.User.lastName}</p>

                            {/* Render the course description using Markdown */}
                            <ReactMarkdown>{course.description}</ReactMarkdown>
                        
                        </div>
                        <div>
                            {/* Display optional course information with fallback text */}
                            <h3 className="course--detail--title">Estimated Time</h3>
                            <p>{course.estimatedTime || "Not Provided"}</p>

                            <h3 className="course--detail--title">Materials Needed</h3>
                            <div className="course--detail--list">
                                <ReactMarkdown>{course.materialsNeeded || "Not Provided"}</ReactMarkdown>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default CourseDetail;