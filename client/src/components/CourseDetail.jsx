import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

// Displays detailed information about an individual course
const CourseDetail = () => {

    // Retrieve the course ID from the URL parameters
    const { id } = useParams();
    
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

    // Display a loading message until course data is available
    if(!course) {
        return <p>Loading...</p>;
    }
    
    return (
        <main>
            {/* Provide course management and navigation options */}
            <div className="actions--bar">
                <div className="wrap">
                    <Link className="button" to={`/courses/${id}/update`}>Update Course</Link>
                    <a className="button" href="#">Delete Course</a>
                    <Link className="button button-secondary" to="/">Return to List</Link>
                </div>
            </div>
            
            <div className="wrap">
                <h2>Course Detail</h2>
                <form>
                    <div className="main--flex">
                        <div>
                            {/* Render the course description using Markdown */}
                            <h3 className="course--detail--title">Course</h3>
                            <h4 className="course--name">{course.title}</h4>
                            <p>By {course.User.firstName} {course.User.lastName}</p>

                            {/* Render the course description using Markdown */}
                            <p><ReactMarkdown>{course.description}</ReactMarkdown></p>
                        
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