import React from "react";
import StudentCard from "./StudentCard";

function StudentListSection({ students, selectedStudent, onSelectStudent }) {
  return (
    <div className="section">
      <h1>Student Directory</h1>
      <div className="card-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            isSelected={selectedStudent?.id === student.id}
            onSelect={onSelectStudent}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentListSection;