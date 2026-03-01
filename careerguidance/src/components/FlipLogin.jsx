import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FlipLogin() {
  const navigate = useNavigate();
  const [flipped, setFlipped] = useState(true); // start with Signup

  const [role, setRole] = useState("");
  const [education, setEducation] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [skills, setSkills] = useState("");

  // Extra fields for counsellors
  const [about, setAbout] = useState("");
  const [company, setCompany] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [instagram, setInstagram] = useState("");

  const handleFlip = () => setFlipped(!flipped);

  // -----------------------------------------
  // SIGNUP (Backend Connected)
  // -----------------------------------------
  const handleSignup = async () => {
    if (!email || !password || !role || !mobile || !skills) {
      alert("Please fill all required fields!");
      return;
    }

    if (role === "student" && !education) {
      alert("Please select your education/stream!");
      return;
    }

    if (role === "counsellor" && (!about || !company || !linkedin)) {
      alert("Please complete counsellor profile fields!");
      return;
    }

    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        role,
        mobile,
        skills,
        education: role === "student" ? education : "All",
        about,
        company,
        linkedin,
        instagram,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Signup successful! Please login.");
      setFlipped(false); // switch to login
    } else {
      alert(data.message);
    }
  };

  // -----------------------------------------
  // LOGIN (Backend Connected)
  // -----------------------------------------
  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("loggedInUser", JSON.stringify(data.user));
      navigate(
        data.user.role === "student"
          ? "/student-dashboard"
          : "/counsellor-dashboard"
      );
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="flip-card">
      <div className={`flip-card-inner ${flipped ? "flipped" : ""}`}>

        {/* SIGNUP */}
        <div className="flip-card-front">
          <h2>Signup</h2>
          <input type="email" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <input type="text" placeholder="Mobile"
            value={mobile} onChange={(e) => setMobile(e.target.value)} />

          <h3>Select Role:</h3>
          <div className="role-select">
            <button className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}>Student</button>
            <button className={role === "counsellor" ? "active" : ""}
              onClick={() => setRole("counsellor")}>Counsellor</button>
          </div>

          {role === "student" && (
            <>
              <h3>Select Education/Stream:</h3>
              <select value={education}
                onChange={(e) => setEducation(e.target.value)}>
                <option value="">Select</option>
                <option value="10th">10th</option>
                <option value="Engineering">Engineering</option>
                <option value="Medical">Medical</option>
                <option value="Graduate">Graduate</option>
              </select>
            </>
          )}

          {role === "counsellor" && (
            <>
              <h3>About / Bio</h3>
              <textarea placeholder="Write a short bio..."
                value={about} onChange={(e) => setAbout(e.target.value)} />

              <h3>Company / Organization</h3>
              <input type="text" placeholder="Company name"
                value={company} onChange={(e) => setCompany(e.target.value)} />

              <h3>LinkedIn Profile</h3>
              <input type="text" placeholder="LinkedIn URL"
                value={linkedin} onChange={(e) => setLinkedin(e.target.value)} />

              <h3>Instagram Profile (optional)</h3>
              <input type="text" placeholder="Instagram URL"
                value={instagram} onChange={(e) => setInstagram(e.target.value)} />
            </>
          )}

          <h3>Enter Skills:</h3>
          <input type="text" placeholder="e.g., React, Python"
            value={skills} onChange={(e) => setSkills(e.target.value)} />

          <button onClick={handleSignup}>Signup</button>
          <p>
            Already have an account?
            <span className="toggle-link" onClick={handleFlip}> Login </span>
          </p>
        </div>

        {/* LOGIN */}
        <div className="flip-card-back">
          <h2>Login</h2>
          <input type="email" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={handleLogin}>Login</button>
          <p>
            Don’t have an account?
            <span className="toggle-link" onClick={handleFlip}> Signup </span>
          </p>
        </div>

      </div>
    </div>
  );
}
