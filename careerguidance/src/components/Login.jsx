const handleSubmit = async (e) => {
  e.preventDefault();

  if (isLogin) {
    // ---- LOGIN API CALL ----
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: username,   // using username input as email
        password: password
      }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("loggedInUser", JSON.stringify(data.user));
      alert("Login Successful!");
      // Add navigate("/dashboard") if needed
    } else {
      alert("Invalid Credentials!");
    }

  } else {
    // ---- REGISTER API CALL ----
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        email,
        mobile,
        password,
        role: "student"  // optional
      }),
    });

    const data = await res.json();
    alert(data.message);
  }
};
