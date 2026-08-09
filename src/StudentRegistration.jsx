import React, { useState } from "react";

function StudentRegistration() {

  const [studentName, setStudentName] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <h2>Student Registration UI</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <hr />

      <h3>Student Details</h3>

      <p>Student Name: {studentName}</p>
      <p>Course: {course}</p>
      <p>Email: {email}</p>

    </div>
  );
}

export default StudentRegistration;