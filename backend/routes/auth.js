import express from "express";
import sql, { getPool } from "../config/database.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const pool = await getPool();

    const result = await pool
      .request()
      .input("Email", sql.NVarChar, email)
      .query(`
        SELECT
          u.UserID,
          u.FullName,
          u.Email,
          u.PasswordHash,
          u.Phone,
          u.Avatar,
          u.Status,
          r.RoleName
        FROM Users u
        INNER JOIN Roles r
          ON u.RoleID = r.RoleID
        WHERE u.Email = @Email
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({
        message: "Email không tồn tại"
      });
    }

    const user = result.recordset[0];
    console.log("===== USER FROM DB =====");
    console.log(user);

    // Tạm thời so sánh mật khẩu text
    if (user.PasswordHash !== password) {
      return res.status(401).json({
        message: "Sai mật khẩu"
      });
    }
    console.log("ROLE FROM DB:", user.RoleName);

    res.json({
      UserID: user.UserID,
      FullName: user.FullName,
      Email: user.Email,
      Phone: user.Phone,
      Avatar: user.Avatar,
      Role: user.RoleName
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message
    });
  }
});

export default router;