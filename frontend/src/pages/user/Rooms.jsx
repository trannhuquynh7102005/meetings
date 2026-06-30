import React from 'react';

import "./Rooms.css";

function Rooms() {

    const rooms = [
        {
            id: 1,
            name: "Phòng A101",
            capacity: 10,
            status: "Trống"
        },
        {
            id: 2,
            name: "Phòng A102",
            capacity: 20,
            status: "Đang sử dụng"
        },
        {
            id: 3,
            name: "Phòng B201",
            capacity: 15,
            status: "Trống"
        }
    ];

    return (
        <div className="rooms">

            <div className="rooms-header">

                <h2>🏢 Phòng họp</h2>

                <button>+ Thêm phòng</button>

            </div>

            <div className="rooms-grid">

                {rooms.map(room => (

                    <div className="room-card" key={room.id}>

                        <h3>{room.name}</h3>

                        <p>👥 Sức chứa: {room.capacity} người</p>

                        <span className={room.status === "Trống" ? "status free" : "status used"}>
                            {room.status}
                        </span>

                        <button className="btn-book">
                            Đặt phòng
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Rooms;