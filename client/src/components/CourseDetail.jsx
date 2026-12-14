import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

const CourseDetail = () => {
    const { id } = useParams();
    
    const [ course, setCourse ] = useState(null);
    useEffect(() => {
        const url = `http://localhost:5000/api/courses/${id}`;    
        
        fetch(url)
            .then(response => {
                return response.json()
            })
            .then(data => {
                setCourse(data);
            })
    }, [id]);

    if(!course) {
        return <p>Loading...</p>;
    }
    
    return (
        <main>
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
                            <h3 className="course--detail--title">Course</h3>
                            <h4 className="course--name">{course.title}</h4>
                            <p>By {course.User.firstName} {course.User.lastName}</p>

                            <p><ReactMarkdown>{course.description}</ReactMarkdown></p>
                        
                        </div>
                        <div>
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
    )
}

export default CourseDetail;