import './App.css';
import Course from './pages/Course';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SupportPage from './pages/SupportPage';
import Layout from './Layout';
import HomePage from './pages/HomePage';
import About from './pages/About';
import ContactPage from './pages/Contact';
import CourseDetail from './pages/CourseDetail';
import ServicePage from './pages/ServicePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout ជាដំបូង */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="courses" element={<Course />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="Service" element={<ServicePage />} />
          {/* <Route path="services" element={<ServicesPage />} /> */}
          <Route path="about" element={<About />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;



