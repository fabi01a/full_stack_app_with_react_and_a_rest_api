import { Link } from 'react-router-dom';

// Allows users to create a new course
const CreateCourse = () => {
    return (
        <main>
            <div className="wrap">
                <h2>Create Course</h2>

                {/* Plaeholder for course validation errors */}
                <div className="validation--errors">
                    <h3>Validation Errors</h3>
                    <ul>
                        <li>Please provide a value for "Title"</li>
                        <li>Please provide a value for "Description"</li>
                    </ul>
                </div>

                {/* Form for collecting new course information */}
                <form>
                    <div className="main--flex">
                        <div>
                            {/* Collect required course information */}
                            <label htmlFor="courseTitle">Course Title</label>
                            <input 
                                id="courseTitle" 
                                name="courseTitle" 
                                type="text" 
                            />

                            {/* Placeholdere for the authenticated user's name */}
                            <p>By Joe Smith</p>

                            <label htmlFor="courseDescription">Course Description</label>
                            <textarea id="courseDescription" name="courseDescription"></textarea>
                        </div>
                        
                        <div>
                            {/* Collect optional course information */}
                            <label htmlFor="estimatedTime">Estimated Time</label>
                            <input id="estimatedTime" name="estimatedTime" type="text" />

                            <label htmlFor="materialsNeeded">Materials Needed</label>
                            <textarea id="materialsNeeded" name="materialsNeeded"></textarea>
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