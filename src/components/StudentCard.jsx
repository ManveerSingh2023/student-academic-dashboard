import React from "react";

function StudentCard({ student, isSelected, onSelect }) {
  return (
    <div className={`card ${isSelected ? "selected" : ""}`}>
      <h2>{student.name}</h2>
      <p><strong>Age:</strong> {student.age}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <p><strong>Grade:</strong> {student.grade}</p>
      <button className="btn-select" onClick={() => onSelect(student)}>
        {isSelected ? "Selected" : "Select Student"}
      </button>
    </div>
  );
}

export default StudentCard;