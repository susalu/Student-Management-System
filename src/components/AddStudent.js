import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentContext } from "../context/StudentContext";

const AddStudent = () => {
  const { state, dispatch } = useStudentContext();
  const { courses, grades } = state;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "Information Science",
    grade: "A",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    dispatch({ type: "ADD_STUDENT", payload: formData });
    alert("✅ Student added successfully!");
    navigate("/students");
  };

  const getCourseIcon = (courseName) => {
    const icons = {
      "Computer Science": "💻",
      "Information Science": "📊",
      Mathematics: "🧮",
      Physics: "🔬",
      Chemistry: "🧪",
      Biology: "🧬",
    };
    return icons[courseName] || "📚";
  };

  return (
    <div className="max-w-2xl mx-auto animate-fadeIn">
      {}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Add New Student</h1>
        <p className="text-white text-opacity-80">
          Fill in the student information below
        </p>
      </div>

      <div className="card p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              👤 Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter student's full name"
              required
            />
          </div>

          {}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              📧 Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter student's email address"
              required
            />
          </div>

          {}
          <div>
            <label
              htmlFor="course"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              📚 Course
            </label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="form-input"
            >
              {courses.map((course) => (
                <option key={course} value={course}>
                  {getCourseIcon(course)} {course}
                </option>
              ))}
            </select>
          </div>

          {}
          <div>
            <label
              htmlFor="grade"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              🎯 Grade
            </label>
            <select
              id="grade"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className="form-input"
            >
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  Grade {grade}
                </option>
              ))}
            </select>
          </div>

          {}
          <div className="flex space-x-4 pt-6">
            <button type="submit" className="btn btn-primary flex-1 text-lg">
              ➕ Add Student
            </button>
            <button
              type="button"
              onClick={() => navigate("/students")}
              className="btn bg-gray-500 text-white flex-1 text-lg hover:bg-gray-600"
            >
              ↩️ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
