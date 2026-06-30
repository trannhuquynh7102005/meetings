import express from "express";
import sql, { getPool } from "../config/database.js";

const router = express.Router();

/* ================= GET ALL ROOMS ================= */
router.get("/", async (req, res) => {
  try {
    const pool = await getPool();

    const result = await pool.request()
      .query("SELECT * FROM Rooms");

    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= CREATE ROOM ================= */
router.post("/", async (req, res) => {
  try {
    const {  name,
      capacity,
      location,
      description,
      status } = req.body;

    const pool = await getPool();

    await pool.request()
      .input("RoomName", sql.NVarChar, name)
      .input("Capacity", sql.Int, capacity)
      .input("Location", sql.NVarChar, location)
      .input("Description", sql.NVarChar, description)
      .input("Status", sql.Bit, status)
      .query(`
        INSERT INTO Rooms
        (RoomName, Capacity, Location, Description, Status)
        VALUES
        (@RoomName, @Capacity, @Location, @Description, @Status)
      `);

    res.json({ message: "Thêm phòng thành công" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;