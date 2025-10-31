import React, { createContext, useContext, useReducer } from "react";

const StudentContext = createContext();

const initialState = {
  students: [
    {
      id: 1,
      name: "Enaya",
      email: "Enaya@email.com",
      course: "Computer Science",
      grade: "A",
    },
    {
      id: 2,
      name: "Abebe",
      email: "Abebe@email.com",
      course: "Mathematics",
      grade: "B",
    },
    {
      id: 3,
      name: "Hanan",
      email: "Hanan@email.com",
      course: "Information Technology",
      grade: "A",
    },
    {
      id: 4,
      name: "Almaz",
      email: "Almaz@email.com",
      course: "Physics",
      grade: "C",
    },
    {
      id: 1,
      name: "Semira",
      email: "Semira@email.com",
      course: "Computer Science",
      grade: "A",
    },
  ],
  courses: [
    "Computer Science",
    "Information Technology",
    "Information Science",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
  ],
  grades: ["A", "B", "C", "D", "F"],
};

function studentReducer(state, action) {
  switch (action.type) {
    case "ADD_STUDENT":
      return {
        ...state,
        students: [...state.students, { ...action.payload, id: Date.now() }],
      };

    case "UPDATE_STUDENT":
      return {
        ...state,
        students: state.students.map((student) =>
          student.id === action.payload.id ? action.payload : student
        ),
      };

    case "DELETE_STUDENT":
      return {
        ...state,
        students: state.students.filter(
          (student) => student.id !== action.payload
        ),
      };

    default:
      return state;
  }
}

export const StudentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(studentReducer, initialState);

  return (
    <StudentContext.Provider value={{ state, dispatch }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentContext = () => {
  const context = useContext(StudentContext);
  return context;
};
