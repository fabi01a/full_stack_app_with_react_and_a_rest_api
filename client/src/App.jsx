import Header from  './components/Header.jsx'
import { Routes, Route } from 'react-router-dom'
import Courses from './components/Courses.jsx'
import CourseDetail from './components/CourseDetail.jsx'
import UserSignIn from './components/UserSignIn.jsx'
import UserSignUp from './components/UserSignUp.jsx'

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/signIn" element={<UserSignIn />} />
        <Route path="/signUp" element={<UserSignUp />} />
      </Routes>
    </>
  )
}

export default App;