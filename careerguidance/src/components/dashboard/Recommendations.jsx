import React from "react";

export default function Recommendations({ studentData }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Recommended Careers</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {studentData.topCareers.map((career, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold">{career.name}</h3>
            <p>Required Skills: {career.skills.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
