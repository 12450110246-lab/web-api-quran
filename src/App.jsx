import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import DetailSurat from "./pages/DetailSurat";

function App() {
  return (
    <Router>
      <div className="d-flex">
        <Navbar />
        <Routes>
          <Route path="/" element={<div className="p-4" style={{marginLeft:"250px"}}><h1>Selamat Datang di My-Quran</h1></div>} />
          <Route path="/surat/:nomor" element={<DetailSurat />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;