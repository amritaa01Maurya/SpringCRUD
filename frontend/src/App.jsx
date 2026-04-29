import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Student from "./pages/Student";

function App() {
  return (
     <Router>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-semibold text-center mb-6 text-gray-800">
            Student Record Management
        </h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Student />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;