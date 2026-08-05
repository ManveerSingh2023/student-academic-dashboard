import React from "react";

function OverviewSection({ totalStudents, selectedStudent }) {
  return (
    <div className="section">
      <h1>Dashboard Overview</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Enrolled</h3>
          <p className="stat-number">{totalStudents}</p>
        </div>
        <div className="stat-card">
          <h3>Active Status</h3>
          <p className="stat-number text-green">Optimal</p>
        </div>
      </div>

      <div className="focused-student-box">
        <h2>Active Selection Focus</h2>
        {selectedStudent ? (
          <div>
            <p><strong>Name:</strong> {selectedStudent.name}</p>
            <p><strong>Course:</strong> {selectedStudent.course}</p>
            <p><strong>Grade:</strong> {selectedStudent.grade}</p>
          </div>
        ) : (
          <p className="placeholder-text">No student selected. Go to "Students List" tab to select one.</p>
        )}
      </div>
    </div>
  );
}

export default OverviewSection;