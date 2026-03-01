import React from "react";

export default function SummaryCards({ studentData }) {
  return (
    <div className="flex gap-4 mb-6">
      <div className="bg-blue-200 p-4 rounded-lg">Education: {studentData.education}</div>
      <div className="bg-green-200 p-4 rounded-lg">Skills Matched: {studentData.skillsMatched}</div>
      <div className="bg-yellow-200 p-4 rounded-lg">Top Careers: {studentData.topCareers.length}</div>
    </div>
  );
}
