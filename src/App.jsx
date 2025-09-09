import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'
import Header from './components/common/Header';
import WhatsAppChat from './components/common/WhatsAppChat';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeacherPage from './pages/TeacherPage';
import ClassPage from './pages/ClassPage';
import YogaDetails from './pages/YogaDetails';
import BlogPage from './pages/BlogPage';
import BlogDetails from './pages/BlogDetails';
import LoginPage from './pages/LoginPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/AboutPage" element={<AboutPage />} />
        <Route path="/TeacherPage" element={<TeacherPage />} />
        <Route path="/ClassPage" element={<ClassPage />} />
       <Route path="/YogaDetails/:id" element={<YogaDetails />} />
        <Route path="/BlogPage" element={<BlogPage />} />
        <Route path="/BlogDetails" element={<BlogDetails />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/ContactPage" element={<ContactPage />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
      <WhatsAppChat />
      <Footer />
    </Router>
  );
}

export default App;
