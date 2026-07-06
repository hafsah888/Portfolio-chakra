import { Box } from '@chakra-ui/react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Education from './pages/Education';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';

function App() {
  return (
    <Box
      bg="#0f2f2f"        
      minH="100vh"
      color="#f0fdf4"     
    >
      <Navbar />

      <Box p={8}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
