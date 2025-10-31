import React from "react";
import { Link } from "react-router-dom";
import { useStudentContext } from "../context/StudentContext";

const StudentList = () => {
  const { state, dispatch } = useStudentContext();
  const { students } = state;

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      dispatch({ type: "DELETE_STUDENT", payload: id });
    }
  };

  const getCourseIcon = (courseName) => {
    const icons = {
      "Computer Science": "💻",
      "Information Technology": "💻",
      "Information Science": "📊",
      Mathematics: "🧮",
      Physics: "🔬",
      Chemistry: "🧪",
      Biology: "🧬",
    };
    return icons[courseName] || "📚";
  };

  return (
    <div className="animate-fadeIn">
      {}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">All Students</h1>
          <p className="text-white text-opacity-80">
            Manage all student records
          </p>
        </div>
        <Link to="/add" className="btn btn-primary mt-4 md:mt-0">
          ➕ Add New Student
        </Link>
      </div>

      {students.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-6">📝</div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            No Students Yet
          </h3>
          <p className="text-gray-600 mb-6">
            Start by adding your first student to the system
          </p>
          <Link to="/add" className="btn btn-primary text-lg">
            Add Your First Student
          </Link>
        </div>
      ) : (
        <div className="card p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-700">
                    Student
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-700">
                    Course
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-700">
                    Grade
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr
                    key={student.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-300 animate-fadeIn"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {student.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">
                            {student.name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {student.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">
                          {getCourseIcon(student.course)}
                        </span>
                        <span className="font-medium text-gray-700">
                          {student.course}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-2 rounded-full text-sm font-semibold ${
                          student.grade === "A"
                            ? "bg-green-100 text-green-800 border border-green-200"
                            : student.grade === "B"
                            ? "bg-blue-100 text-blue-800 border border-blue-200"
                            : student.grade === "C"
                            ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                            : student.grade === "D"
                            ? "bg-orange-100 text-orange-800 border border-orange-200"
                            : "bg-red-100 text-red-800 border border-red-200"
                        }`}
                      >
                        {student.grade}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-3">
                        <Link
                          to={`/edit/${student.id}`}
                          className="text-blue-500 hover:text-blue-700 font-semibold text-sm bg-blue-50 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-blue-100"
                        >
                          ✏️ Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(student.id)}
                          className="text-red-500 hover:text-red-700 font-semibold text-sm bg-red-50 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-red-100"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
