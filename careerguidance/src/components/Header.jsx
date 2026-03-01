import React from "react";

export default function Header({ user, notifications, onSearch }) {
  return (
    <div className="dashboard-header">
      <div>
        <img src="https://via.placeholder.com/40" alt="profile" className="profile-pic"/>
        <span>Welcome, {user.email.split("@")[0]}</span>
      </div>
      <div className="header-right">
        <input type="text" placeholder="Search..." onChange={e => onSearch(e.target.value)} />
        <div className="notification-icon">
          🔔
          {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
        </div>
      </div>
    </div>
  );
}
