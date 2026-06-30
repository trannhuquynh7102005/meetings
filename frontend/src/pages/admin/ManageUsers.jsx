import React from 'react';
import { useState } from "react";
import "./ManageUsers.css";

function ManageUsers() {

    const [users, setUsers] = useState([
        { id: 1, name: "Admin", role: "admin" },
        { id: 2, name: "User A", role: "user" }
    ]);

    const changeRole = (id) => {

        const updated = users.map(u => {

            if (u.id === id) {

                return {
                    ...u,
                    role: u.role === "admin" ? "user" : "admin"
                };

            }

            return u;

        });

        setUsers(updated);
    };

    const deleteUser = (id) => {
        setUsers(users.filter(u => u.id !== id));
    };

    return (
        <div className="manage">

            <h2>👤 Quản lý người dùng</h2>

            <div className="table">

                {users.map(user => (

                    <div className="row" key={user.id}>

                        <span>{user.name}</span>

                        <span className={user.role}>
                            {user.role}
                        </span>

                        <div className="actions">

                            <button onClick={() => changeRole(user.id)}>
                                Đổi quyền
                            </button>

                            <button onClick={() => deleteUser(user.id)}>
                                Xoá
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ManageUsers;