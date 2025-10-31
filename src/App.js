import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { StudentProvider } from "./context/StudentContext";
import Dashboard from "./components/Dashboard";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import EditStudent from "./components/EditStudent";

function App() {
  return (
    <StudentProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
          {}
          <nav className="bg-white bg-opacity-10 backdrop-blur-md border-b border-white border-opacity-20">
            <div className="container mx-auto px-4">
              <div className="flex justify-between items-center py-4">
                <Link to="/" className="text-2xl font-bold text-white">
                  🎓 Student Manager
                </Link>
                <div className="flex space-x-6">
                  <Link
                    to="/"
                    className="text-white font-semibold hover:text-blue-200 transition-colors duration-300"
                  >
                    📊 Dashboard
                  </Link>
                  <Link
                    to="/students"
                    className="text-white font-semibold hover:text-blue-200 transition-colors duration-300"
                  >
                    👥 Students
                  </Link>
                  <Link
                    to="/add"
                    className="text-white font-semibold hover:text-blue-200 transition-colors duration-300"
                  >
                    ➕ Add Student
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {}
          <div className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<StudentList />} />
              <Route path="/add" element={<AddStudent />} />
              <Route path="/edit/:id" element={<EditStudent />} />
            </Routes>
          </div>
        </div>
      </Router>
    </StudentProvider>
  );
}

export default App;
