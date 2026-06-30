import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// User Pages
import Dashboard from "./pages/user/Dashboard";
import Meetings from "./pages/user/Meetings";
import Rooms from "./pages/user/Rooms";
import Attendance from "./pages/user/Attendance";
import Settings from "./pages/user/Settings";

// Admin Pages
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import ManageRooms from "./pages/admin/ManageRooms";
import ManageUsers from "./pages/admin/ManageUsers";

// ================= HÀM TRỢ GIÚP LẤY QUYỀN VÀ CHUẨN HÓA IN HOA =================
const getCleanRole = () => {
    try {
        const userJson = localStorage.getItem("user");
        if (!userJson) return "";
        
        const user = JSON.parse(userJson);
        // Hỗ trợ kiểm tra cả chữ hoa chữ thường: Role, role, ROLE, hoặc authorities
        const rawRole = user?.Role || user?.role || user?.ROLE || "";
        
        // Trả về chuỗi IN HOA HOÀN TOÀN (Vd: "ADMIN", "USER")
        return rawRole.toString().toUpperCase().trim();
    } catch (error) {
        console.error("Lỗi đọc thông tin User từ localStorage:", error);
        return "";
    }
};

// ================= BỘ LỌC BẢO VỆ TUYẾN ĐƯỜNG (AUTH GUARDS) =================

// 1. Bộ điều hướng gốc khi người dùng truy cập trang chủ "/"
const HomeRedirect = () => {
    const role = getCleanRole();
    if (!role) return <Navigate to="/login" replace />;
    
    // Nếu là Admin hoặc có tiền tố ROLE_ADMIN từ Spring Boot
    if (role === "ADMIN" || role === "ROLE_ADMIN") {
        return <Navigate to="/admin/dashboard" replace />;
    }
    // Ngược lại mặc định là User
    return <Navigate to="/dashboard" replace />;
};

// 2. Bảo vệ tuyến đường của USER
const UserRoute = () => {
    const role = getCleanRole();
    if (!role) return <Navigate to="/login" replace />;
    
    // Nếu cố tình dùng tài khoản Admin vào trang User -> Đá về đúng trang chủ điều hướng
    if (role === "ADMIN" || role === "ROLE_ADMIN") {
        return <Navigate to="/" replace />;
    }
    return <UserLayout />;
};

// 3. Bảo vệ tuyến đường của ADMIN
const AdminRoute = () => {
    const role = getCleanRole();
    if (!role) return <Navigate to="/login" replace />;
    
    // Nếu không phải là Admin -> Đá ngược về trang chủ để chuyển về giao diện User
    if (role !== "ADMIN" && role !== "ROLE_ADMIN") {
        return <Navigate to="/" replace />;
    }
    return <AdminLayout />;
};


function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* ĐƯỜNG DẪN XÁC THỰC */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* ĐIỀU HƯỚNG GỐC CỦA HỆ THỐNG */}
                <Route path="/" element={<HomeRedirect />} />

                {/* ================= PHÂN HỆ DÀNH CHO USER ================= */}
                <Route path="/" element={<UserRoute />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="meetings" element={<Meetings />} />
                    <Route path="rooms" element={<Rooms />} />
                    <Route path="attendance" element={<Attendance />} />
                    <Route path="settings" element={<Settings />} />
                </Route>

                {/* ================= PHÂN HỆ DÀNH CHO ADMIN ================= */}
                <Route path="/admin" element={<AdminRoute />}>
                    <Route path="dashboard" element={<DashboardAdmin />} />
                    <Route path="rooms" element={<ManageRooms />} />
                    <Route path="users" element={<ManageUsers />} />
                </Route>

                {/* ĐƯỜNG DẪN LỖI 404 - TỰ ĐỘNG ĐẨY VỀ ĐÚNG NƠI ĐÚNG CHỖ */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;