import React from "react";
import {
    Dashboard,
    Event,
    MeetingRoom,
    CheckCircle,
    Settings,
    Group,
    Logout
} from "@mui/icons-material";

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const role = user?.Role;

    const userMenu = [
        {
            title: "Tổng quan",
            path: "/dashboard",
            icon: <Dashboard />
        },
        {
            title: "Lịch họp",
            path: "/meetings",
            icon: <Event />
        },
        {
            title: "Phòng họp",
            path: "/rooms",
            icon: <MeetingRoom />
        },
        {
            title: "Điểm danh",
            path: "/attendance",
            icon: <CheckCircle />
        },
        {
            title: "Cài đặt",
            path: "/settings",
            icon: <Settings />
        }
    ];

    const adminMenu = [
        {
            title: "Dashboard",
            path: "/admin/dashboard",
            icon: <Dashboard />
        },
        {
            title: "Quản lý phòng",
            path: "/admin/rooms",
            icon: <MeetingRoom />
        },
        {
            title: "Quản lý người dùng",
            path: "/admin/users",
            icon: <Group />
        }
    ];

    const menus = role === "Admin" ? adminMenu : userMenu;

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/login", { replace: true });

    };

    return (

        <aside className="sidebar">

            <div>

                <div className="logo">

                    <div className="logo-icon">
                        M
                    </div>

                    <div>
                        <h2>Meeting Room</h2>
                        <span>Management</span>
                    </div>

                </div>

                <nav>

                    {menus.map(item => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "menu active" : "menu"
                            }
                        >

                            {item.icon}

                            <span>{item.title}</span>

                        </NavLink>

                    ))}

                </nav>

            </div>

            <button
                className="logout"
                onClick={logout}
            >

                <Logout />

                Đăng xuất

            </button>

        </aside>

    );
}

export default Sidebar;