import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./component/Sidebar/Sidebar.jsx";
import Menubar from "./component/Menubar/Menubar.jsx";

import { ToastContainer } from "react-toastify";

import AddProduct from "./pages/AddProduct/AddProduct.jsx";
import ListProduct from "./pages/ListProduct/ListProduct.jsx";
import Orders from "./pages/Order/Order.jsx";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const toggleSidebar = () => setSidebarVisible((v) => !v);

  return (
    <div className="d-flex">
      <Sidebar sidebarVisible={sidebarVisible} />

      <div className="flex-grow-1">
        <Menubar toggleSidebar={toggleSidebar} />

        <ToastContainer position="top-right" autoClose={3000} />

        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<h2>Home</h2>} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/list" element={<ListProduct />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="*" element={<h2>Page Not Found</h2>} /> 
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;