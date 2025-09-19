
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState, useEffect } from "react";
import Student from "./Students.js"

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [course, setCourse] = useState("");
  const [student, setStudent] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);
  const [newCourseName, setNewCourseName] = useState("");

  // Load from localStorage on start
  useEffect(() => {
    const savedStudent = localStorage.getItem("student");
    if (savedStudent) {
      const parsed = JSON.parse(savedStudent);
      setStudent(new Student(parsed.name, parsed.age, parsed.grade, parsed.courses));
      setName(parsed.name);
      setAge(parsed.age);
      setGrade(parsed.grade);
    }
  }, []);

  const saveStudent = () => {
    const newStudent = new Student(name, age, grade, student?.courses || []);
    setStudent(newStudent);

    // Save in localStorage
    localStorage.setItem("student", JSON.stringify(newStudent));

    // Save in sessionStorage (optional)
    sessionStorage.setItem("student", JSON.stringify(newStudent));
  };

  const getINFO = () => {
    if (student) {
      student.getInfo();
    }
  }




  const addCourse = () => {
    if (student && course.trim() !== "") {
      student.enrollCourse(course);
      setStudent({ ...student });
      localStorage.setItem("student", JSON.stringify(student));
      sessionStorage.setItem("student", JSON.stringify(student));
      setCourse("");
    }
  };

  const deleteCourse = (courseName) => {
    if (student) {
      student.dropCourse(courseName);
      setStudent({ ...student });
      localStorage.setItem("student", JSON.stringify(student));
      sessionStorage.setItem("student", JSON.stringify(student));
    }
  };

  const startEditing = (courseName) => {
    setEditingCourse(courseName);
    setNewCourseName(courseName);
  };

  const saveEdit = () => {
    if (student && newCourseName.trim() !== "") {
      student.editCourse(editingCourse, newCourseName);
      setStudent({ ...student });
      localStorage.setItem("student", JSON.stringify(student));
      sessionStorage.setItem("student", JSON.stringify(student));
      setEditingCourse(null);
      setNewCourseName("");
    }
  };




  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">🎓 Student Info</h1>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Name"
            className="w-full border rounded-md p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            className="w-full border rounded-md p-2"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            type="text"
            placeholder="Grade"
            className="w-full border rounded-md p-2"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />

          <button
            onClick={saveStudent}
            className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
          >
            Save Student
          </button>
        </div>

        {student && (
          <div className="mt-6">
            <ul>
              <h2 className="text-xl font-semibold">📋 Student Details</h2>
              <p className="mt-2">{getINFO()}</p>

              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Add Course"
                  className="w-full border rounded-md p-2"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                />
                <button
                  onClick={addCourse}
                  className="mt-2 w-full bg-green-600 text-white p-2 rounded-md hover:bg-green-700"
                >
                  Add Course
                </button>
              </div>{student.courses.length > 0 ? (
                <p></p>
              ) : (
                <p>No courses enrolled.</p>
              )}
            </ul>
          </div>
        )}
        <div>

          {student && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold">📋 Student Details</h2>
              {/* <p className="mt-2">{student.getInfo()}</p> */}



              <h3 className="mt-4 font-medium">📚 Courses:</h3>
              <ul className="list-disc pl-5 space-y-2">
                {student.courses.length > 0 ? (
                  student.courses.map((c, i) => (
                    <li key={i} className="flex justify-between items-center">
                      {editingCourse === c ? (
                        <div className="flex gap-2 w-full">
                          <input
                            type="text"
                            className="flex-grow border rounded-md p-1"
                            value={newCourseName}
                            onChange={(e) => setNewCourseName(e.target.value)}
                          />
                          <button
                            onClick={saveEdit}
                            className="bg-blue-500 text-white px-3 py-1 rounded-md"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingCourse(null)}
                            className="bg-gray-400 text-white px-3 py-1 rounded-md"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <span>{c}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEditing(c)}
                              className="bg-yellow-500 text-white px-3 py-1 rounded-md"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteCourse(c)}
                              className="bg-red-600 text-white px-3 py-1 rounded-md"
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </li>
                  ))
                ) : (
                  <p>No courses enrolled.</p>
                )}
              </ul>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
