import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Students from "./pages/students/Students";
import Navbar from "./components/navbar/Navbar";

export default function App() {
  return (
    <div style={{ display: "flex" }}>
      <Navbar />
      <div style={{ flex: 1, background: "white", minHeight: "100vh", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
        </Routes>
      </div>
    </div>
  );
}
