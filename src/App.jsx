import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DriversPage from "./pages/DriversPage";
import ConstructorsPage from "./pages/ConstructorsPage";
import NavBar from "./components/NavBar";

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/drivers" />} />
        <Route path="/drivers" element={<DriversPage />} />
        <Route path="/constructors" element={<ConstructorsPage />} />
      </Routes>
    </Router>
  );
}
