import React from "react";
import LeftPanel from "./LeftPanel";
import { Outlet } from "react-router-dom";
import "./AuthLayout.css";

const AuthLayout = () => {
  return (
    <div className="auth-layout-container">
      <div className="auth-layout">
        <div className="left-panel-wrapper">
          <LeftPanel />
        </div>
        <div className="right-panel-wrapper">
          <Outlet />
        </div>
      </div>
      <footer className="footer">
        &copy; {new Date().getFullYear()} Career Guidance. All rights reserved.
      </footer>
    </div>
  );
};

export default AuthLayout;
