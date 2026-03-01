import React from "react";

export default function CardGrid({ courses, jobs, counsellors, saveJobOrCourse, requestAppointment, searchTerm }) {
  return (
    <div className="cards-grid">
      <h2>Courses</h2>
      {courses.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map(c => (
        <div className="card" key={c.id}>
          <h3>{c.name}</h3>
          <p>Progress: {c.completed}%</p>
          <button onClick={() => saveJobOrCourse(c)}>Save</button>
        </div>
      ))}

      <h2>Jobs</h2>
      {jobs.filter(j => j.title.toLowerCase().includes(searchTerm.toLowerCase())).map(j => (
        <div className="card" key={j.id}>
          <h3>{j.title}</h3>
          <p>{j.company} - {j.location}</p>
          <button onClick={() => saveJobOrCourse(j)}>Save</button>
        </div>
      ))}

      <h2>Counsellors</h2>
      {counsellors.map(c => (
        <div className="card" key={c.id}>
          <h3>{c.name}</h3>
          <p>{c.specialization}</p>
          <p>{c.availability}</p>
          <input type="date" id={`date-${c.id}`} />
          <select id={`slot-${c.id}`}>
            <option value="">Select Slot</option>
            {c.slots.map((s,i) => <option key={i}>{s}</option>)}
          </select>
          <button onClick={() => {
            const date = document.getElementById(`date-${c.id}`).value;
            const slot = document.getElementById(`slot-${c.id}`).value;
            if(date && slot) requestAppointment(c,date,slot);
          }}>Book</button>
        </div>
      ))}
    </div>
  );
}
