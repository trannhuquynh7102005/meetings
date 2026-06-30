import React from 'react';

import {
  Search,
  NotificationsNone,
  KeyboardArrowDown,
  Logout,
  Person
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  // Sau này lấy từ API
  const user = {
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@gmail.com",
    role: "User", // Admin | User
    avatar: "https://i.pravatar.cc/150?img=12"
  };

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (

    <header className="navbar">

      {/* LEFT */}

      <div className="navbar-left">

        <div className="search-box">

          <Search />

          <input
            type="text"
            placeholder="Tìm kiếm..."
          />

        </div>

      </div>

      {/* RIGHT */}

      <div className="navbar-right">

        {/* Notification */}

        <button className="notify-btn">

          <NotificationsNone />

          <span className="badge">3</span>

        </button>

        {/* User */}

        <div className="user-info">

          <img
            src={user.avatar}
            alt="avatar"
          />

          <div className="user-text">

            <h4>{user.fullName}</h4>

            <p>{user.role}</p>

          </div>

          <KeyboardArrowDown />

        </div>

      </div>

    </header>

  );

}

export default Navbar;