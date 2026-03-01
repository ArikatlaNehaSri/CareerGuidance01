import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function CounsellorDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState({});

  // Profile fields
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [company, setCompany] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [instagram, setInstagram] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser || loggedInUser.role !== "counsellor") navigate("/");
    else {
      setUser(loggedInUser);

      // Load profile
      setUsername(loggedInUser.username || "");
      setBio(loggedInUser.bio || "");
      setCompany(loggedInUser.company || "");
      setExperience(loggedInUser.experience || "");
      setSkills(loggedInUser.skills || "");
      setLinkedin(loggedInUser.linkedin || "");
      setGithub(loggedInUser.github || "");
      setInstagram(loggedInUser.instagram || "");
      setPortfolio(loggedInUser.portfolio || "");
      setSlots(loggedInUser.slots || []);

      // Load students
      const allStudents = JSON.parse(localStorage.getItem("users"))?.filter(u => u.role === "student") || [];
      setStudents(allStudents);

      // Load appointments
      const myAppointments = [];
      allStudents.forEach(s => {
        s.appointments?.forEach(a => {
          if(a.counsellor === loggedInUser.username) myAppointments.push({ ...a, studentEmail: s.email });
        });
      });
      setAppointments(myAppointments);

      // Load counsellor chats
      const savedChats = JSON.parse(localStorage.getItem("counsellorChats")) || {};
      setChats(savedChats);
    }
  }, [navigate]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  const saveProfile = () => {
    const updatedUser = { ...user, username, bio, company, experience, skills, linkedin, github, instagram, portfolio, slots };
    setUser(updatedUser);

    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const idx = allUsers.findIndex(u => u.email === user.email);
    if (idx >= 0) allUsers[idx] = updatedUser;
    localStorage.setItem("users", JSON.stringify(allUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    alert("Profile updated!");
  };

  const filteredStudents = students.filter(s => s.email.toLowerCase().includes(searchTerm.toLowerCase()));

  // Chat send: updates both counsellorChats and studentChats
  const sendMessage = () => {
    if (!message || !selectedStudent) return;

    const newMsg = { sender: "counsellor", text: message, time: new Date().toLocaleTimeString() };

    // Update counsellor chats
    const updatedChats = { ...chats };
    if (!updatedChats[selectedStudent.email]) updatedChats[selectedStudent.email] = [];
    updatedChats[selectedStudent.email].push(newMsg);
    setChats(updatedChats);
    localStorage.setItem("counsellorChats", JSON.stringify(updatedChats));

    // Update student chats
    const studentChats = JSON.parse(localStorage.getItem("studentChats")) || {};
    if (!studentChats[selectedStudent.email]) studentChats[selectedStudent.email] = [];
    studentChats[selectedStudent.email].push(newMsg);
    localStorage.setItem("studentChats", JSON.stringify(studentChats));

    setMessage("");
  };

  const removeStudent = (studentEmail) => {
    if (!window.confirm("Are you sure you want to remove this student completely?")) return;
    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    allUsers = allUsers.filter(u => u.email !== studentEmail);
    localStorage.setItem("users", JSON.stringify(allUsers));
    setStudents(prev => prev.filter(s => s.email !== studentEmail));
    alert("Student removed!");
  };

  return (
    <div className="dashboard-container">
      <div className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</div>
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>Dashboard</h2>
        <ul>
          <li className={activeTab === "home" ? "active" : ""} onClick={() => { setActiveTab("home"); setSidebarOpen(false); }}>🏠 Home</li>
          <li className={activeTab === "students" ? "active" : ""} onClick={() => { setActiveTab("students"); setSidebarOpen(false); }}>👨‍🎓 Students</li>
          <li className={activeTab === "appointments" ? "active" : ""} onClick={() => { setActiveTab("appointments"); setSidebarOpen(false); }}>📅 Appointments</li>
          <li className={activeTab === "chat" ? "active" : ""} onClick={() => { setActiveTab("chat"); setSidebarOpen(false); }}>💬 Chat</li>
          <li className={activeTab === "profile" ? "active" : ""} onClick={() => { setActiveTab("profile"); setSidebarOpen(false); }}>👤 Profile</li>
          <li className="logout" onClick={handleLogout}>🚪 Logout</li>
        </ul>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>Welcome, {user.username} 🎉</h1>
          <div className="search-bar">
            <input type="text" placeholder="Search students..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            <span>🔍</span>
          </div>
        </div>

        {searchTerm && (
          <div className="search-results">
            {filteredStudents.length > 0 ? (
              <div className="card-grid">
                {filteredStudents.map(s => (
                  <div key={s.email} className="card">
                    <h4>{s.username || s.email}</h4>
                    <p><b>Email:</b> <a href={`mailto:${s.email}`}>{s.email}</a></p>
                    <p><b>Education:</b> {s.education}</p>
                    <p><b>Skills:</b> {s.skills}</p>
                    <button onClick={() => removeStudent(s.email)}>Remove Student</button>
                  </div>
                ))}
              </div>
            ) : <p>No students found.</p>}
          </div>
        )}

        {!searchTerm && (
          <>
            {/* Tabs */}
            {activeTab === "home" && (
              <div className="card-grid">
                <div className="card"><h3>Total Students</h3><p>{students.length}</p></div>
                <div className="card"><h3>Appointments</h3><p>{appointments.length}</p></div>
              </div>
            )}

            {activeTab === "students" && (
              <div className="card-grid">
                {students.map(s => (
                  <div key={s.email} className="card">
                    <h4>{s.username || s.email}</h4>
                    <p><b>Email:</b> <a href={`mailto:${s.email}`}>{s.email}</a></p>
                    <p><b>Education:</b> {s.education}</p>
                    <p><b>Skills:</b> {s.skills}</p>
                    <button onClick={() => removeStudent(s.email)}>Remove Student</button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "appointments" && (
              <div className="card-grid">
                {appointments.length === 0 ? <p>No appointments scheduled.</p> :
                  appointments.map((a, i) => (
                    <div key={i} className="card">
                      <p><b>Student:</b> {a.studentEmail}</p>
                      <p><b>Date:</b> {a.date}</p>
                      <p><b>Slot:</b> {a.slot}</p>
                      <p><b>Status:</b> {a.status}</p>
                    </div>
                  ))
                }
              </div>
            )}

            {/* Chat Tab */}
            {activeTab === "chat" && (
              <div className="chat-section">
                <div className="chat-sidebar">
                  <h3>Students</h3>
                  {students.map(s => (
                    <div key={s.email} className={`chat-user ${selectedStudent?.email === s.email ? "active" : ""}`} onClick={() => setSelectedStudent(s)}>
                      {s.username || s.email}
                    </div>
                  ))}
                </div>
                <div className="chat-box">
                  {selectedStudent ? (
                    <>
                      <h3>Chat with {selectedStudent.username || selectedStudent.email}</h3>
                      <div className="chat-messages">
                        {(chats[selectedStudent.email] || []).map((m, i) => (
                          <div key={i} className={`chat-message ${m.sender === "counsellor" ? "counsellor" : "student"}`}>
                            <b>{m.sender === "counsellor" ? "You" : selectedStudent.username || selectedStudent.email}:</b> {m.text} <span className="time">{m.time}</span>
                          </div>
                        ))}
                      </div>
                      <div className="chat-input">
                        <input type="text" placeholder="Type a message..." value={message} onChange={e => setMessage(e.target.value)} />
                        <button onClick={sendMessage}>Send</button>
                      </div>
                    </>
                  ) : <p>Select a student to chat.</p>}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="profile-section">
                <p><b>Email:</b> {user.email}</p>
                <p><b>Role:</b> {user.role}</p>
                <p><b>Username:</b> <input type="text" value={username} onChange={e => setUsername(e.target.value)} /></p>
                <p><b>Bio:</b> <input type="text" value={bio} onChange={e => setBio(e.target.value)} /></p>
                <p><b>Company:</b> <input type="text" value={company} onChange={e => setCompany(e.target.value)} /></p>
                <p><b>Experience:</b> <input type="text" value={experience} onChange={e => setExperience(e.target.value)} /></p>
                <p><b>Skills:</b> <input type="text" value={skills} onChange={e => setSkills(e.target.value)} /></p>
                <p><b>LinkedIn:</b> <input type="text" value={linkedin} onChange={e => setLinkedin(e.target.value)} /></p>
                <p><b>GitHub:</b> <input type="text" value={github} onChange={e => setGithub(e.target.value)} /></p>
                <p><b>Instagram:</b> <input type="text" value={instagram} onChange={e => setInstagram(e.target.value)} /></p>
                <p><b>Portfolio:</b> <input type="text" value={portfolio} onChange={e => setPortfolio(e.target.value)} /></p>
                <p><b>Slots:</b> <input type="text" placeholder="comma separated e.g. 10:00AM,11:00AM" value={slots.join(",")} onChange={e => setSlots(e.target.value.split(","))} /></p>
                <button onClick={saveProfile}>Save Profile</button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
