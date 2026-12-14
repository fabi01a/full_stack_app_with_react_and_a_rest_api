import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Displays a list of all available courses
const Courses = () => {
    
    // Store the courses retrieved from the REST API
    const [courses, setCourses] = useState([]);
    
    // Fetch all courses when the component mounts
    useEffect(() => {
        const url = "http://localhost:5000/api/courses";    
        
        fetch(url)
            .then(response => {
                return response.json()
            })
            .then(data => {
                // Update state with the retrieved course data
                setCourses(data);
            })
    }, []);

    return (
        <main>
            <div className="wrap main--grid">

                {/* Dynamically render each course with a link to its detail page */}
                {courses.map(course => (
                    <Link key={course.id} className="course--module course--link" to={`/courses/${course.id}`}>
                        <h2 className="course--label">Course</h2>
                        <h3 className="course--title">{course.title}</h3>
                    </Link>
                ))}

                {/* Provide navigation to the course creation page */}
                <Link className="course--module course--add--module" to="/courses/create">
                    <span className="course--add--title">
                        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px"
                        viewBox="0 0 13 13" className="add"><polygon points="7,6 7,0 6,0 6,6 0,6 0,7 6,7 6,13 7,13 7,7 13,7 13,6 "></polygon></svg>
                        New Course
                    </span>
                </Link>
            </div>
        </main>
    );
};

export default Courses;