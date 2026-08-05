import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import OverviewSection from "./components/OverviewSection";
import StudentListSection from "./components/StudentListSection";
import CourseSection from "./components/CourseSection";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const students = [
    { id: 1, name: "Manveer", age: 21, course: "B.E. CSE", grade: "A" },
    { id: 2, name: "Harsh", age: 21, course: "B.Tech IT", grade: "B+" },
    { id: 3, name: "Ankit", age: 21, course: "BCA", grade: "A+" },
    { id: 4, name: "Aayush", age: 22, course: "B.E. ECE", grade: "A-" },
    { id: 5, name: "Lala", age: 20, course: "B.Sc CS", grade: "O" },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="content-area">
        {activeTab === "overview" && (
          <OverviewSection
            totalStudents={students.length}
            selectedStudent={selectedStudent}
          />
        )}
        {activeTab === "students" && (
          <StudentListSection
            students={students}
            selectedStudent={selectedStudent}
            onSelectStudent={setSelectedStudent}
          />
        )}
        {activeTab === "courses" && <CourseSection students={students} />}
      </main>
    </div>
  );
}

export default App;