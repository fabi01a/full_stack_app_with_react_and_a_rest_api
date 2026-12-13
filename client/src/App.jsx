import Header from  './components/Header.jsx'
import { Routes, Route } from 'react-router-dom'
import Courses from './components/Courses.jsx'

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
      </Routes>
    </>
  )
}

export default App;