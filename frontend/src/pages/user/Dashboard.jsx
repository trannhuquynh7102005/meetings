import React from 'react';
import "./Dashboard.css";

function Dashboard() {

    return (
        <div className="dashboard">

            <h2>📊 Tổng quan</h2>

            <div className="stats">

                <div className="card blue">
                    <h3>12</h3>
                    <p>Cuộc họp hôm nay</p>
                </div>

                <div className="card green">
                    <h3>5</h3>
                    <p>Phòng đang sử dụng</p>
                </div>

                <div className="card orange">
                    <h3>28</h3>
                    <p>Tổng cuộc họp</p>
                </div>

                <div className="card purple">
                    <h3>45</h3>
                    <p>Người tham gia</p>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;