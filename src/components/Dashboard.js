import React from 'react';
import { Link } from 'react-router-dom';
import { useStudentContext } from '../context/StudentContext';

const Dashboard = () => {
  const { state } = useStudentContext();
  const { students, courses } = state;

  const totalStudents = students.length;
  const totalCourses = courses.length;
  
  const courseCounts = students.reduce((acc, student) => {
    acc[student.course] = (acc[student.course] || 0) + 1;
    return acc;
  }, {});

  const gradeCounts = students.reduce((acc, student) => {
    acc[student.grade] = (acc[student.grade] || 0) + 1;
    return acc;
  }, {});

  const getCourseIcon = (courseName) => {
    const icons = {
      'Computer Science': '💻',
      'Information Technology': '💻',
      'Information Science': '📊',
      'Mathematics': '🧮',
      'Physics': '🔬',
      'Chemistry': '🧪',
      'Biology': '🧬'
    };
    return icons[courseName] || '📚';
  };

  return (
    <div className="animate-fadeIn">
      {}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Student Dashboard</h1>
        <p className="text-white text-opacity-80">Manage your students easily</p>
      </div>

      {}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {}
        <div className="stats-card animate-fadeIn" style={{animationDelay: '0.1s'}}>
          <div className="text-3xl mb-2">👥</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Total Students</h3>
          <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
        </div>

        {}
        <div className="stats-card animate-fadeIn" style={{animationDelay: '0.2s'}}>
          <div className="text-3xl mb-2">📚</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Available Courses</h3>
          <p className="text-3xl font-bold text-green-600">{totalCourses}</p>
        </div>

        {}
        <div className="stats-card animate-fadeIn" style={{animationDelay: '0.3s'}}>
          <div className="text-3xl mb-2">⚡</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <Link to="/add" className="btn btn-primary block text-center mb-3">
            Add New Student
          </Link>
          <Link to="/students" className="btn bg-gray-600 text-white block text-center hover:bg-gray-700">
            View All Students
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {}
        <div className="card p-6 animate-fadeIn" style={{animationDelay: '0.4s'}}>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">📋 Recent Students</h3>
          
          {students.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">😔</div>
              <p className="text-gray-500 mb-4">No students found</p>
              <Link to="/add" className="btn btn-primary">
                Add Your First Student
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {students.slice(0, 5).map((student, index) => (
                <div key={student.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{student.name}</h4>
                      <p className="text-sm text-gray-600">{student.course}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    student.grade === 'A' ? 'bg-green-100 text-green-800' :
                    student.grade === 'B' ? 'bg-blue-100 text-blue-800' :
                    student.grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    Grade: {student.grade}
                  </span>
                </div>
              ))}
            </div>
          )}
          
          {students.length > 5 && (
            <div className="mt-6 text-center">
              <Link to="/students" className="text-blue-500 hover:text-blue-700 font-semibold">
                View All Students →
              </Link>
            </div>
          )}
        </div>

        {}
        <div className="card p-6 animate-fadeIn" style={{animationDelay: '0.5s'}}>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">📊 Course Distribution</h3>
          
          <div className="space-y-4">
            {courses.map(course => (
              <div key={course} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getCourseIcon(course)}</span>
                  <span className="font-medium text-gray-700">{course}</span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {courseCounts[course] || 0} students
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;