import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AdminLayout() {
    return (
        <div className="layout">

            <Sidebar />

            <div className="main">

                <Navbar />

                <div className="page-content">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default AdminLayout;