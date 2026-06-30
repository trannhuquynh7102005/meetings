import React from 'react';
import { useState } from "react";
import "./Attendance.css";

function Attendance() {

    const [meetings, setMeetings] = useState([
        {
            id: 1,
            title: "Họp dự án A",
            time: "09:00 - 10:00",
            room: "A101",
            status: "pending"
        },
        {
            id: 2,
            title: "Họp kế hoạch",
            time: "13:00 - 14:00",
            room: "B201",
            status: "attended"
        },
        {
            id: 3,
            title: "Họp team",
            time: "15:00 - 16:00",
            room: "A102",
            status: "absent"
        }
    ]);

    const handleCheckIn = (id) => {
        const updated = meetings.map(m => {
            if (m.id === id) {
                return { ...m, status: "attended" };
            }
            return m;
        });

        setMeetings(updated);
    };

    return (
        <div className="attendance">

            <h2>✅ Điểm danh cuộc họp</h2>

            <div className="attendance-list">

                {meetings.map(meeting => (

                    <div className="attendance-card" key={meeting.id}>

                        <div className="info">

                            <h3>{meeting.title}</h3>

                            <p>🕒 {meeting.time}</p>

                            <p>🏢 Phòng: {meeting.room}</p>

                        </div>

                        <div className="status-box">

                            {meeting.status === "attended" && (
                                <span className="status attended">Đã điểm danh</span>
                            )}

                            {meeting.status === "absent" && (
                                <span className="status absent">Chưa điểm danh</span>
                            )}

                            {meeting.status === "pending" && (
                                <button
                                    className="checkin-btn"
                                    onClick={() => handleCheckIn(meeting.id)}
                                >
                                    Điểm danh
                                </button>
                            )}

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Attendance;