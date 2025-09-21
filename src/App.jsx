import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DriversApi from "./api/DriversApi";
import ConstructorsApi from "./api/ConstructorsApi";
import NavBar from "./components/NavBar";
import { Typography } from "@mui/material";

export default function App() {
  return (
    <Router>

      <NavBar />

      <Typography variant="h4" align="center" gutterBottom sx={{ marginTop:2}}>
          F1 Championship Standings Application
      </Typography>

      <Routes>
        <Route path="/" element={<Navigate to="/drivers" />} />
        <Route path="/drivers" element={<DriversApi />} />
        <Route path="/constructors" element={<ConstructorsApi />} />
      </Routes>
    </Router>
  );
}
