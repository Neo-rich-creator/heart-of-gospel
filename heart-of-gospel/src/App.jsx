import { Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome.jsx";
import Register from "./pages/Register.jsx";

import "./styles.css";

export default function App() {
  return (
    <div className="app">



      {/* Application Pages */}
      <Routes>

        {/* Default Welcome Page */}
        <Route
          path="/"
          element={<Welcome />}
        />

        {/* Registration Page */}
        <Route
          path="/register"
          element={<Register />}
        />

      </Routes>

    </div>
  );
}
