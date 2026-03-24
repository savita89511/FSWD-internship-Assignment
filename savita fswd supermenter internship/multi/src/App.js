import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Mood from "./Mood";
import SignupForm from "./SignupForm";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center" }}>
        
        <h1>My App</h1>

        <nav>
          <Link to="/">Mood</Link> |{" "}
          <Link to="/signup">Signup</Link>
        </nav>

        <Routes>
          {/* DEFAULT PAGE */}
          <Route path="/" element={<Mood />} />

          <Route path="/signup" element={<SignupForm />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;