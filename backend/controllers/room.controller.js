const { sql, poolPromise } = require("../config/database");

// GET ALL ROOMS
const getRooms = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM Rooms");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// CREATE ROOM
const createRoom = async (req, res) => {
  try {
    const { name, capacity, description } = req.body;

    const pool = await poolPromise;

    await pool.request()
      .input("name", sql.NVarChar, name)
      .input("capacity", sql.Int, capacity)
      .input("description", sql.NVarChar, description)
      .query(`
        INSERT INTO Rooms (name, capacity, description)
        VALUES (@name, @capacity, @description)
      `);

    res.json({ message: "Created successfully" });

  } catch (err) {
    res.status(500).send(err.message);
  }
};

// UPDATE ROOM
const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, capacity, description } = req.body;

    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, id)
      .input("name", sql.NVarChar, name)
      .input("capacity", sql.Int, capacity)
      .input("description", sql.NVarChar, description)
      .query(`
        UPDATE Rooms
        SET name=@name, capacity=@capacity, description=@description
        WHERE id=@id
      `);

    res.json({ message: "Updated successfully" });

  } catch (err) {
    res.status(500).send(err.message);
  }
};

// DELETE ROOM
const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;

    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, id)
      .query("DELETE FROM Rooms WHERE id=@id");

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    res.status(500).send(err.message);
  }
};


module.exports = {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom
};
const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        message: "Room API OK"
    });
});

export default router;