import Header from  './components/Header.jsx';
import { Routes, Route } from 'react-router-dom';
import Courses from './components/Courses.jsx';
import CourseDetail from './components/CourseDetail.jsx';
import UserSignIn from './components/UserSignIn.jsx';
import UserSignUp from './components/UserSignUp.jsx';
import UserSignOut from './components/UserSignOut.jsx';
import CreateCourse from './components/CreateCourse.jsx';

// Defines the application's layout and navigation routes
const App = () => {
  return (
    <>
    {/* Display the header across all pages */}
      <Header />
      {/* Define routes and their corresponding components */}
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/signin" element={<UserSignIn />} />
        <Route path="/signup" element={<UserSignUp />} />
        <Route path="/signout" element={<UserSignOut />} />
        <Route path="/courses/create" element={<CreateCourse />} />
      </Routes>
    </>
  );
};

export default App;