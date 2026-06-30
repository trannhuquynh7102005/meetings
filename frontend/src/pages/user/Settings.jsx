import React from 'react';
import { useState } from "react";
import "./Settings.css";

function Settings() {

    const [user, setUser] = useState({
        name: "Nguyễn Văn A",
        email: "user@gmail.com",
        phone: "0123456789",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = (e) => {
        e.preventDefault();

        // giả lập update (sau này gọi API SQL)
        alert("Cập nhật thành công!");

        console.log("Updated user:", user);
    };

    return (
        <div className="settings">

            <h2>⚙ Cài đặt tài khoản</h2>

            <form className="settings-form" onSubmit={handleSave}>

                <div className="form-group">
                    <label>Họ tên</label>
                    <input
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Số điện thoại</label>
                    <input
                        name="phone"
                        value={user.phone}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Mật khẩu mới</label>
                    <input
                        name="password"
                        type="password"
                        placeholder="Nhập mật khẩu mới"
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">
                    Lưu thay đổi
                </button>

            </form>

        </div>
    );
}

export default Settings;