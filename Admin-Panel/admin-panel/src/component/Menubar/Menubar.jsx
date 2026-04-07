

import React from "react";

export const Menubar = ({ toggleSidebar }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
      <div className="container-fluid">

        {/* Sidebar Toggle Button */}
        <button className="btn btn-primary me-3" onClick={toggleSidebar}>
          <i className="bi bi-list"></i>
        </button>

      
        {/* Mobile Navbar Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

      
        

      </div>
    </nav>
  );
};

export default Menubar;
