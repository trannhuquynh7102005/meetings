import React from 'react';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        // MOCK (sau này thay bằng API SQL Server)
        const newUser = {
            name: form.name,
            email: form.email,
            password: form.password,
            role: "user"
        };

        // lưu tạm localStorage
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Đăng ký thành công!");

        navigate("/login");
    };

    return (
        <div className="register-container">

            <div className="register-box">

                <h2>Đăng ký</h2>

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Họ tên"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Mật khẩu"
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Tạo tài khoản
                    </button>

                </form>

                <p className="hint">
                    Sau khi đăng ký sẽ chuyển về trang đăng nhập
                </p>

            </div>

        </div>
    );
}

export default Register;