import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../services/authService";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            // Xóa sạch dữ liệu cũ lưu trong máy để chống lag quyền
            localStorage.clear();

            const res = await login(form);

            const rawRole = res.data?.Role || res.data?.role || res.data?.ROLE || "";
            const cleanRole = rawRole.toString().toUpperCase().trim();

            localStorage.setItem("user", JSON.stringify(res.data));

            if (cleanRole === "ADMIN" || cleanRole === "ROLE_ADMIN") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }

        } catch (err) {
            console.error("LỖI ĐĂNG NHẬP:", err);
            alert(
                err.response?.data?.message || "Đăng nhập thất bại! Vui lòng kiểm tra lại tài khoản."
            );
        }
    };

    return (
        <div className="login-page">
            {/* Banner trên cùng */}
            <div className="login-topbar">
                <svg className="logo-icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 16C20 16 24 48 36 48C48 48 52 16 56 16" stroke="url(#g)" strokeWidth="6" strokeLinecap="round"/>
                    <path d="M8 48C20 48 24 16 36 16C48 16 52 48 56 48" stroke="url(#g2)" strokeWidth="6" strokeLinecap="round"/>
                    <defs>
                        <linearGradient id="g" x1="8" y1="16" x2="56" y2="48">
                            <stop stopColor="#FF3CAC"/>
                            <stop offset="0.5" stopColor="#784BA0"/>
                            <stop offset="1" stopColor="#2B86C5"/>
                        </linearGradient>
                        <linearGradient id="g2" x1="8" y1="48" x2="56" y2="16">
                            <stop stopColor="#2B86C5"/>
                            <stop offset="0.5" stopColor="#784BA0"/>
                            <stop offset="1" stopColor="#FF3CAC"/>
                        </linearGradient>
                    </defs>
                </svg>
                <h1>Meeting Room</h1>
            </div>

            {/* Nội dung form */}
            <div className="login-body">
                <div className="login-card">
                    <h2>Đăng Nhập Hệ Thống</h2>

                    <form onSubmit={handleLogin}>
                        <div className="login-form-fields">
                            <input
                                type="text"
                                name="email"
                                placeholder="Email/ Tên đăng nhập"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Mật khẩu"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="login-options">
                            <label>
                                <input type="checkbox" />
                                Ghi nhớ đăng nhập
                            </label>
                        </div>

                        <button type="submit" className="login-btn">
                            Đăng nhập
                        </button>
                    </form>

                    <a href="#forgot" className="forgot-link">Quên mật khẩu?</a>

                    <Link to="/register" className="create-account-btn">
                        Tạo tài khoản mới
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Login;
