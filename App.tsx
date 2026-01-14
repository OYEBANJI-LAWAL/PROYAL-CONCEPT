
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Academy from './pages/Academy';
import CourseStructure from './pages/Academy/CourseStructure';
import Pricing from './pages/Academy/Pricing';
import Enroll from './pages/Academy/Enroll';
import Services from './pages/Services';
import HireTalent from './pages/HireTalent';
import Resources from './pages/Resources';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans selection:bg-gold/30 selection:text-navy">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            
            {/* Academy Routes */}
            <Route path="/academy" element={<Academy />} />
            <Route path="/academy/course-structure" element={<CourseStructure />} />
            <Route path="/academy/pricing" element={<Pricing />} />
            <Route path="/academy/enroll" element={<Enroll />} />
            
            <Route path="/services" element={<Services />} />
            <Route path="/hire-talent" element={<HireTalent />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
