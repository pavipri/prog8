import React, { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");

  // Add Student
  const addStudent = () => {
    if (name.trim() === "") return;

    const newStudent = {
      id: Date.now(),
      name: name,
    };

    setStudents([...students, newStudent]);
    setName("");
  };

  // Delete Student
  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // Filtered Search
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Manager</h1>

      {/* Add Student */}
      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addStudent}>Add</button>

      <br /><br />

      {/* Search Student */}
      <input
        type="text"
        placeholder="Search student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Student List</h3>

      {filteredStudents.length === 0 ? (
        <p>No students found</p>
      ) : (
        <ul>
          {filteredStudents.map((student) => (
            <li key={student.id}>
              {student.name}{" "}
              <button onClick={() => deleteStudent(student.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}