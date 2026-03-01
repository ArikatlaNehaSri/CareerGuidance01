import React from "react";
import { useNavigate } from "react-router-dom";
import "./RoleSelect.css";

const RoleSelect = () => {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    navigate(`/signup/${role}`);
  };

  return (
    <div className="role-container">
      <h2>Select Your Role to Signup</h2>
      <button onClick={() => handleSelect("student")}>Student</button>
      <button onClick={() => handleSelect("counsellor")}>Counselor</button>
    </div>
  );
};

export default RoleSelect;
