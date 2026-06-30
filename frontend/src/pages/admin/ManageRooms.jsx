import React, { useEffect, useState } from "react";
import "./ManageRooms.css";
import { getRooms, createRoom } from "../../services/roomService";

function ManageRooms() {

  const [open, setOpen] = useState(false);
  const [rooms, setRooms] = useState([]);

  const [form, setForm] = useState({
    name: "",
    capacity: "",
    description: ""
  });

  // ================= LOAD DATA =================
  const fetchRooms = async () => {
    try {
      const res = await getRooms();
      setRooms(res.data);
    } catch (err) {
      console.log("Load rooms error:", err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ================= CREATE ROOM =================
  const handleSubmit = async () => {
    try {
      await createRoom({
        name: form.name,
        capacity: Number(form.capacity),
        description: form.description
      });

      setOpen(false);

      setForm({
        name: "",
        capacity: "",
        description: ""
      });

      // reload list realtime
      fetchRooms();

    } catch (err) {
      console.log("Create error:", err);
    }
  };

  return (
    <div className="rooms-page">

      {/* HEADER */}
      <div className="rooms-header">
        <h2>Quản lý phòng họp</h2>

        <button
          className="btn-add"
          onClick={() => setOpen(true)}
        >
          + Thêm phòng
        </button>
      </div>

      {/* TABLE */}
      <div className="rooms-table">

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên phòng</th>
              <th>Sức chứa</th>
              <th>Vị trí</th>
              <th>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map((room) => (
              <tr key={room.RoomID}>
                <td>{room.RoomID}</td>
                <td>{room.RoomName}</td>
                <td>{room.Capacity}</td>
                <td>{room.Location}</td>
                <td>
                  {room.Status ? "🟢 Hoạt động" : "🔴 Bảo trì"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* MODAL */}
      {open && (
        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-header">
              <h3>Thêm phòng họp</h3>
              <span onClick={() => setOpen(false)}>×</span>
            </div>

            <div className="modal-body">

              <input
                name="name"
                placeholder="Tên phòng"
                value={form.name}
                onChange={handleChange}
              />

              <input
                name="capacity"
                placeholder="Sức chứa"
                value={form.capacity}
                onChange={handleChange}
              />

              <textarea
                name="description"
                placeholder="Mô tả"
                value={form.description}
                onChange={handleChange}
              />

            </div>

            <div className="modal-footer">

              <button onClick={() => setOpen(false)}>
                Hủy
              </button>

              <button onClick={handleSubmit}>
                Thêm phòng
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default ManageRooms;