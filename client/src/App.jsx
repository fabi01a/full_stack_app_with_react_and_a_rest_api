import Header from  './components/Header.jsx'
import { Routes, Route } from 'react-router-dom'
import Courses from './components/Courses.jsx'
import CourseDetail from './components/CourseDetail.jsx'

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
      </Routes>
    </>
  )
}

export default App;