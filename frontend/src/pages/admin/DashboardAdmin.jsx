import React from "react";
import "./DashboardAdmin.css";

function DashboardAdmin() {

    console.log("ADMIN DASHBOARD");

    return (
        <div className="admin-dashboard">

            <h2>📊 Admin Dashboard</h2>

            <div className="admin-stats">

                <div className="card blue">
                    <h3>24</h3>
                    <p>Người dùng</p>
                </div>

                <div className="card green">
                    <h3>8</h3>
                    <p>Phòng họp</p>
                </div>

                <div className="card orange">
                    <h3>15</h3>
                    <p>Cuộc họp hôm nay</p>
                </div>

            </div>

        </div>
    );
}

export default DashboardAdmin;