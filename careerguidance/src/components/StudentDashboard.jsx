import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [skills, setSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCounsellor, setSelectedCounsellor] = useState(null);
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState({});
  const [selectedSlots, setSelectedSlots] = useState({});
  const [selectedDates, setSelectedDates] = useState({});

  // Load user info and chats
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser || loggedInUser.role !== "student") navigate("/");
    else {
      setUser(loggedInUser);
      if (loggedInUser.skills) setSkills(loggedInUser.skills.split(","));
      if (loggedInUser.appointments) setAppointments(loggedInUser.appointments);
    }

    const savedChats = JSON.parse(localStorage.getItem("studentChats")) || {};
    setChats(savedChats);
  }, [navigate]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  const addSkill = (skill) => {
    if (!skills.includes(skill) && skill !== "") {
      const updatedSkills = [...skills, skill];
      setSkills(updatedSkills);
      const updatedUser = { ...user, skills: updatedSkills.join(",") };
      setUser(updatedUser);
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    }
  };

  const requestAppointment = (counsellor, date, slot) => {
    const conflict = appointments.find(
      (a) => a.counsellor === counsellor.username && a.date === date && a.slot === slot
    );
    if (conflict) {
      alert("Already booked!");
      return;
    }
    const newAppointment = { counsellor: counsellor.username, date, slot, status: "Pending" };
    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    const updatedUser = { ...user, appointments: updatedAppointments };
    setUser(updatedUser);
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    alert(`Appointment booked with ${counsellor.username} on ${date} at ${slot}`);
  };

  const saveJobOrCourse = (item) => {
    if (!savedItems.includes(item)) setSavedItems([...savedItems, item]);
  };

  // Mock Courses and Jobs
  const courses = [
    { id: 1, name: "Full Stack Development", link: "https://www.udemy.com/course/full-stack/", completed: 40, stream: "Engineering" },
    { id: 2, name: "Data Science with Python", link: "https://www.udemy.com/course/data-science-python/", completed: 20, stream: "Engineering" },
    { id: 3, name: "Cloud Computing Basics", link: "https://www.udemy.com/course/cloud-computing-basics/", completed: 0, stream: "Engineering" },
    { id: 4, name: "Biology Basics", link: "https://www.khanacademy.org/science/biology", completed: 0, stream: "Medical" },
    { id: 5, name: "Physics Basics", link: "https://www.khanacademy.org/science/physics", completed: 0, stream: "Medical" },
    { id: 6, name: "Mathematics for Class 10", link: "https://www.khanacademy.org/math/class-10", completed: 0, stream: "10th" },
    { id: 7, name: "Science for Class 10", link: "https://www.khanacademy.org/science/class-10", completed: 0, stream: "10th" },
    { id: 8, name: "English Grammar Basics", link: "https://www.khanacademy.org/english/class-10", completed: 0, stream: "10th" },
  ];

  const jobs = [
    { id: 1, title: "Software Engineer", company: "TCS", location: "Hyderabad", link: "https://www.linkedin.com/jobs/view/1" },
    { id: 2, title: "Frontend Developer", company: "Infosys", location: "Bangalore", link: "https://www.linkedin.com/jobs/view/2" },
    { id: 3, title: "Data Analyst", company: "Accenture", location: "Pune", link: "https://www.linkedin.com/jobs/view/3" },
  ];

  const notifications = [
    "New course on AI added!",
    "Counsellor Dr. Mehta has open slots tomorrow.",
    "New jobs posted for BTech graduates.",
  ];

  // Counsellors
  const allUsers = JSON.parse(localStorage.getItem("users")) || [];
  const counsellors = allUsers.filter(u => u.role === "counsellor");

  // Filter based on search
  const filteredCourses = courses.filter(c => {
    if (user.education === "10th") return c.stream === "10th";
    if (user.education === "Medical") return c.stream === "Medical";
    if (user.education === "Engineering") return c.stream === "Engineering";
    return true;
  });

  const coursesFound = filteredCourses.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const jobsFound = jobs.filter(j => j.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const counsellorsFound = counsellors.filter(c => c.username?.toLowerCase().includes(searchTerm.toLowerCase()));

  // Chat send
  const sendMessage = () => {
    if (!message || !selectedCounsellor) return;
    const newMsg = { sender: "student", text: message, time: new Date().toLocaleTimeString() };
    const updatedChats = { ...chats };
    if (!updatedChats[selectedCounsellor.email]) updatedChats[selectedCounsellor.email] = [];
    updatedChats[selectedCounsellor.email].push(newMsg);
    setChats(updatedChats);
    localStorage.setItem("studentChats", JSON.stringify(updatedChats));
    setMessage("");
  };

  return (
    <div className="dashboard-container">
      <div className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</div>
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>Dashboard</h2>
        <ul>
          <li className={activeTab === "home" ? "active" : ""} onClick={() => { setActiveTab("home"); setSidebarOpen(false); }}>🏠 Home</li>
          <li className={activeTab === "courses" ? "active" : ""} onClick={() => { setActiveTab("courses"); setSidebarOpen(false); }}>📚 Courses</li>
          <li className={activeTab === "counsellors" ? "active" : ""} onClick={() => { setActiveTab("counsellors"); setSidebarOpen(false); }}>👩‍🏫 Counsellors</li>
          <li className={activeTab === "jobs" ? "active" : ""} onClick={() => { setActiveTab("jobs"); setSidebarOpen(false); }}>💼 Jobs</li>
          <li className={activeTab === "chat" ? "active" : ""} onClick={() => { setActiveTab("chat"); setSidebarOpen(false); }}>💬 Chat</li>
          <li className={activeTab === "saved" ? "active" : ""} onClick={() => { setActiveTab("saved"); setSidebarOpen(false); }}>⭐ Saved</li>
          <li className={activeTab === "notifications" ? "active" : ""} onClick={() => { setActiveTab("notifications"); setSidebarOpen(false); }}>📢 Notifications</li>
          <li className={activeTab === "profile" ? "active" : ""} onClick={() => { setActiveTab("profile"); setSidebarOpen(false); }}>👤 Profile</li>
          <li className="logout" onClick={handleLogout}>🚪 Logout</li>
        </ul>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>Welcome, {user.username || user.email.split("@")[0]} 🎉</h1>
          <div className="search-bar">
            <input type="text" placeholder="Search courses, jobs, counsellors..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            <span>🔍</span>
          </div>
        </div>

        {/* SEARCH RESULTS */}
        {searchTerm && (
          <div className="search-results">
            {/* Courses */}
            {coursesFound.length > 0 && (
              <>
                <h3>Courses Found</h3>
                <div className="card-grid">
                  {coursesFound.map(c => (
                    <div key={c.id} className="card">
                      <h4>{c.name}</h4>
                      <a href={c.link} target="_blank" rel="noreferrer">Go to Course</a>
                      <p>Progress: {c.completed}%</p>
                      <button onClick={() => saveJobOrCourse(c)}>Save</button>
                    </div>
                  ))}
                </div>
              </>
            )}
            {/* Jobs */}
            {jobsFound.length > 0 && (
              <>
                <h3>Jobs Found</h3>
                <div className="card-grid">
                  {jobsFound.map(j => (
                    <div key={j.id} className="card">
                      <h4>{j.title}</h4>
                      <p>{j.company} - {j.location}</p>
                      <a href={j.link} target="_blank" rel="noreferrer">LinkedIn Job</a>
                      <button onClick={() => saveJobOrCourse(j)}>Save</button>
                    </div>
                  ))}
                </div>
              </>
            )}
            {/* Counsellors */}
            {counsellorsFound.length > 0 && (
              <>
                <h3>Counsellors Found</h3>
                <div className="card-grid">
                  {counsellorsFound.map(c => (
                    <div key={c.email} className="card">
                      <h4>{c.username}</h4>
                      <p><b>Bio:</b> {c.bio}</p>
                      <p><b>Company:</b> {c.company}</p>
                      <p><b>Experience:</b> {c.experience}</p>
                      <p><b>Skills:</b> {c.skills}</p>
                      <p>
                        {c.linkedin && <a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn </a>}
                        {c.github && <a href={c.github} target="_blank" rel="noreferrer">GitHub </a>}
                        {c.instagram && <a href={c.instagram} target="_blank" rel="noreferrer">Instagram </a>}
                        {c.portfolio && <a href={c.portfolio} target="_blank" rel="noreferrer">Portfolio</a>}
                      </p>
                      <input 
                        type="date" 
                        value={selectedDates[c.email] || ""} 
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setSelectedDates(prev => ({ ...prev, [c.email]: e.target.value }))}
                      />
                      <select
                        value={selectedSlots[c.email] || ""}
                        onChange={(e) => setSelectedSlots(prev => ({ ...prev, [c.email]: e.target.value }))}
                      >
                        <option value="">Select Slot</option>
                        {c.slots?.map((s, i) => <option key={i} value={s}>{s}</option>)}
                      </select>
                      <button onClick={() => {
                        const date = selectedDates[c.email];
                        const slot = selectedSlots[c.email];
                        if (!date || !slot) { alert("Select date & slot"); return; }
                        requestAppointment(c, date, slot);
                        setSelectedDates(prev => ({ ...prev, [c.email]: "" }));
                        setSelectedSlots(prev => ({ ...prev, [c.email]: "" }));
                      }}>Book</button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* REST OF TABS (Home, Courses, Jobs, Counsellors, Chat, Saved, Notifications, Profile) */}
        {!searchTerm && (
          <>
            {/* Home Tab */}
            {activeTab === "home" && (
              <div className="card-grid">
                <div className="card"><h3>Courses Enrolled</h3><p>{filteredCourses.length}</p></div>
                <div className="card"><h3>Upcoming Appointments</h3><p>{appointments.length}</p></div>
                <div className="card"><h3>Saved Items</h3><p>{savedItems.length}</p></div>
              </div>
            )}

            {/* Courses Tab */}
            {activeTab === "courses" && (
              <div className="card-grid">
                {filteredCourses.map(c => (
                  <div key={c.id} className="card">
                    <h3>{c.name}</h3>
                    <a href={c.link} target="_blank" rel="noreferrer">Go to Course</a>
                    <p>Progress: {c.completed}%</p>
                    <button onClick={() => saveJobOrCourse(c)}>Save</button>
                  </div>
                ))}
              </div>
            )}

            {/* Jobs Tab */}
            {activeTab === "jobs" && (
              <div className="card-grid">
                {jobs.map(j => (
                  <div key={j.id} className="card">
                    <h3>{j.title}</h3>
                    <p>{j.company} - {j.location}</p>
                    <a href={j.link} target="_blank" rel="noreferrer">LinkedIn Job</a>
                    <button onClick={() => saveJobOrCourse(j)}>Save</button>
                  </div>
                ))}
              </div>
            )}

            {/* Counsellors Tab */}
            {activeTab === "counsellors" && (
              <div className="card-grid">
                {counsellors.length === 0 ? <p>No counsellors registered yet.</p> :
                  counsellors.map(c => (
                    <div key={c.email} className="card">
                      <h3>{c.username}</h3>
                      <p><b>Bio:</b> {c.bio}</p>
                      <p><b>Company:</b> {c.company}</p>
                      <p><b>Experience:</b> {c.experience}</p>
                      <p><b>Skills:</b> {c.skills}</p>
                      <p>
                        {c.linkedin && <a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn </a>}
                        {c.github && <a href={c.github} target="_blank" rel="noreferrer">GitHub </a>}
                        {c.instagram && <a href={c.instagram} target="_blank" rel="noreferrer">Instagram </a>}
                        {c.portfolio && <a href={c.portfolio} target="_blank" rel="noreferrer">Portfolio</a>}
                      </p>
                      <input 
                        type="date" 
                        value={selectedDates[c.email] || ""} 
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setSelectedDates(prev => ({ ...prev, [c.email]: e.target.value }))}
                      />
                      <select
                        value={selectedSlots[c.email] || ""}
                        onChange={(e) => setSelectedSlots(prev => ({ ...prev, [c.email]: e.target.value }))}
                      >
                        <option value="">Select Slot</option>
                        {c.slots?.map((s, i) => <option key={i} value={s}>{s}</option>)}
                      </select>
                      <button onClick={() => {
                        const date = selectedDates[c.email];
                        const slot = selectedSlots[c.email];
                        if (!date || !slot) { alert("Select date & slot"); return; }
                        requestAppointment(c, date, slot);
                        setSelectedDates(prev => ({ ...prev, [c.email]: "" }));
                        setSelectedSlots(prev => ({ ...prev, [c.email]: "" }));
                      }}>Book</button>
                    </div>
                  ))
                }
              </div>
            )}

            {/* Chat Tab */}
            {activeTab === "chat" && (
              <div className="chat-section">
                <div className="chat-sidebar">
                  <h3>Counsellors</h3>
                  {counsellors.map(c => (
                    <div key={c.email} className={`chat-user ${selectedCounsellor?.email === c.email ? "active" : ""}`} onClick={() => setSelectedCounsellor(c)}>
                      {c.username} ({c.bio})
                    </div>
                  ))}
                </div>
                <div className="chat-box">
                  {selectedCounsellor ? (
                    <>
                      <h3>Chat with {selectedCounsellor.username}</h3>
                      <div className="chat-messages">
                        {(chats[selectedCounsellor.email] || []).map((m, i) => (
                          <div key={i} className={`chat-message ${m.sender === "student" ? "student" : "counsellor"}`}>
                            <b>{m.sender === "student" ? "You" : selectedCounsellor.username}:</b> {m.text} <span className="time">{m.time}</span>
                          </div>
                        ))}
                      </div>
                      <div className="chat-input">
                        <input type="text" placeholder="Type a message..." value={message} onChange={e => setMessage(e.target.value)} />
                        <button onClick={sendMessage}>Send</button>
                      </div>
                    </>
                  ) : <p>Select a counsellor to chat.</p>}
                </div>
              </div>
            )}

            {/* Saved Tab */}
            {activeTab === "saved" && (
              <div className="card-grid">
                {savedItems.length === 0 ? <p>No saved items.</p> :
                  savedItems.map((item, i) => <div key={i} className="card">{item.name || item.title}</div>)}
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="card-grid">
                {notifications.length === 0 ? <p>No notifications.</p> :
                  notifications.map((n, i) => <div key={i} className="card">{n}</div>)}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="profile-section">
                <p><b>Email:</b> {user.email}</p>
                <p><b>Role:</b> {user.role}</p>
                <p><b>Skills:</b> {skills.map((s, i) => <span key={i} className="skill-badge">{s}</span>)}</p>
                <input type="text" id="skillInput" placeholder="Add Skill" />
                <button onClick={() => {
                  const val = document.getElementById("skillInput").value;
                  addSkill(val);
                  document.getElementById("skillInput").value = "";
                }}>Add Skill</button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
