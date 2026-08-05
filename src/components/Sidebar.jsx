import React from "react";

function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "students", label: "Students List" },
    { id: "courses", label: "Courses" },
  ];

  return (
    <aside className="sidebar">
      <h2>Dashboard</h2>
      <nav>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;