import { BrowserRouter as Router, Routes, Route, Navigate, NavLink } from "react-router-dom";
import DriversPage from "./pages/DriversPage";
import ConstructorsPage from "./pages/ConstructorsPage";

export default function App() {
  return (
    <Router>
      <div className=" event-title min-h-screen bg-gray-100 p-4">
        <div className="card">
          <header className="mb-6">
            <h1 className="font-bold">F1 2025 Championship Standings</h1>
            <nav className="nav">
              <NavLink to="/drivers" 
                className={({ isActive }) => isActive ? "navlink active" : "navlink"}
              >
                Drivers
              </NavLink>

              <NavLink to="/constructors"
                className={({ isActive }) => isActive ? "navlink active" : "navlink"}
              >
                Constructors
              </NavLink>
            </nav>
          </header>

          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/drivers" />} />
              <Route path="/drivers" element={<DriversPage />} />
              <Route path="/constructors" element={<ConstructorsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
