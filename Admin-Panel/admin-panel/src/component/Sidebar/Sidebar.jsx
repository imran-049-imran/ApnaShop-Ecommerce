import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";

const Sidebar = ({ sidebarVisible }) => {
  return (
    <div
      id="sidebar-wrapper"
      className={`${sidebarVisible ? "" : "d-none"}`}
      style={{
        width: 240,
        minHeight: "100vh",
        background: "#ffffff",
        borderRight: "1px solid #f1f1f1",
        transition: "all 0.3s ease",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* LOGO */}
      <div
        style={{
          padding: "28px 0",
          textAlign: "center",
          borderBottom: "1px solid #eee",
        }}
      >
        <img
          src={assets.logo}
          alt="logo"
          height={60}
          width={60}
          style={{ borderRadius: "12px" }}
        />
      </div>

      {/* MENU */}
      <div style={{ marginTop: "10px" }}>
        {[
          {
            path: "/add",
            label: "Add Product",
            icon: "bi-plus-circle",
          },
          {
            path: "/list",
            label: "Product List",
            icon: "bi-box-seam",
          },
          {
            path: "/orders",
            label: "Orders",
            icon: "bi-receipt",
          },
        ].map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="list-group-item list-group-item-action"
            style={({ isActive }) => ({
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: isActive ? "600" : "500",
              color: isActive ? "#0d6efd" : "#555",
              background: isActive
                ? "rgba(13,110,253,0.08)"
                : "transparent",
              borderLeft: isActive
                ? "5px solid #0d6efd"
                : "5px solid transparent",
              transition: "0.2s",
            })}
          >
            <i
              className={`bi ${item.icon}`}
              style={{ fontSize: "18px" }}
            ></i>
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;