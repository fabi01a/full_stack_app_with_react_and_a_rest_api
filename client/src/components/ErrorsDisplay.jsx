// Reusable component for displaying form validation errors
const ErrorsDisplay = ({ errors }) => {

    // Do not render the component if there are no errors
    if (errors.length === 0) {
        return null;
    }

    return (
        <div className="validation--errors">
            <h3>Validation Errors</h3>
            <ul>
                {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                ))}
            </ul>
        </div>
    );
};

export default ErrorsDisplay;