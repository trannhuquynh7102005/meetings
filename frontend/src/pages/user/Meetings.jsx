import React from 'react';
import { useState } from "react";
import "./Meetings.css";

function Meetings() {

    const [open, setOpen] = useState(false);

    return (
        <div className="meetings">

            <div className="header">

                <h2>📅 Lịch họp</h2>

                <button onClick={() => setOpen(true)}>
                    + Tạo cuộc họp
                </button>

            </div>

            {/* LIST */}

            <div className="table">

                <div className="row head">
                    <span>Tên</span>
                    <span>Ngày</span>
                    <span>Giờ</span>
                    <span>Phòng</span>
                </div>

                <div className="row">
                    <span>Họp dự án A</span>
                    <span>25/06</span>
                    <span>09:00</span>
                    <span>A101</span>
                </div>

            </div>

            {/* MODAL */}

            {open && (
                <div className="modal-bg">

                    <div className="modal">

                        <h3>Tạo cuộc họp</h3>

                        <input placeholder="Tên cuộc họp" />
                        <input type="date" />
                        <input type="time" />
                        <input placeholder="Phòng" />

                        <div className="btns">

                            <button onClick={() => setOpen(false)}>
                                Hủy
                            </button>

                            <button>
                                Tạo
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Meetings;