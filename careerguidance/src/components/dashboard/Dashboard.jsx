import React from "react";
import SummaryCards from "./SummaryCards";
import Recommendations from "./Recommendations";
import SkillAnalysis from "./SkillAnalysis";
import { useLocation } from "react-router-dom";

export default function Dashboard() {
  const location = useLocation();
  const { studentData } = location.state;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Welcome, {studentData.name}</h1>
      <SummaryCards studentData={studentData} />
      <Recommendations studentData={studentData} />
      <SkillAnalysis studentData={studentData} />
    </div>
  );
}
