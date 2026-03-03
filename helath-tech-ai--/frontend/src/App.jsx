import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SymptomCheck from './pages/SymptomCheck';
import HospitalLocation from './pages/HospitalLocation';
import AiImage from './pages/AiImage';

function App() {
  return (
    <Router>
      <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/check" element={<SymptomCheck />} />
        <Route path="/hospitalLocation" element={< HospitalLocation/>} />
        <Route path="/ai-image" element={<AiImage/>} />
        
      </Routes>
    </Router>
  );
}

export default App;