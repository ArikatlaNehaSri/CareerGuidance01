import React, { useState } from "react";

export default function ProfileSection({ user, skills, addSkill, appointments }) {
  const [skillInput, setSkillInput] = useState("");

  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Education: {user.education}</p>
      <p>Mobile: {user.mobile}</p>
      <p>Skills: {skills.map((s,i) => <span key={i} className="skill-badge">{s}</span>)}</p>
      <input type="text" placeholder="Add skill" value={skillInput} onChange={e => setSkillInput(e.target.value)}/>
      <button onClick={() => { addSkill(skillInput); setSkillInput(""); }}>Add Skill</button>

      <h3>Appointments</h3>
      {appointments.length === 0 ? <p>No appointments booked.</p> :
        <ul>{appointments.map((a,i) => <li key={i}>{a.counsellor} on {a.date} ({a.slot}) - {a.status}</li>)}</ul>
      }
    </div>
  );
}
