import React from "react";

export default function Sidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen, handleLogout }) {
  const menuItems = [
    { key: "home", label: "Home" },
    { key: "courses", label: "Courses" },
    { key: "counsellors", label: "Counsellors" },
    { key: "jobs", label: "Jobs" },
    { key: "profile", label: "Profile" },
    { key: "notifications", label: "Notifications" },
  ];

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <h2>Menu</h2>
      <ul>
        {menuItems.map(item => (
          <li key={item.key} className={activeTab === item.key ? "active" : ""} onClick={() => setActiveTab(item.key)}>
            {item.label}
          </li>
        ))}
        <li className="logout" onClick={handleLogout}>Logout</li>
      </ul>
    </aside>
  );
}
