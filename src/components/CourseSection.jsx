import React from "react";

function CourseSection({ students }) {
  const courses = [...new Set(students.map((s) => s.course))];

  return (
    <div className="section">
      <h1>Active Departments</h1>
      <ul className="course-list">
        {courses.map((course, index) => {
          const count = students.filter((s) => s.course === course).length;
          return (
            <li key={index} className="course-item">
              <span><strong>{course}</strong></span>
              <span className="badge">{count} Student(s)</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CourseSection;