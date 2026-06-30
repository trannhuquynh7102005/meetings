import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import authRoute from "./routes/auth.js";
import meetingRoute from "./routes/meetings.js";
import roomRoute from "./routes/room.routes.js";

dotenv.config();

const app = express();

// ================= Middleware =================
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= Test API =================
app.get("/", (req, res) => {
  res.json({
    message: "Meeting Management API is running"
  });
});

// ================= Routes =================
app.use("/api/auth", authRoute);
app.use("/api/meetings", meetingRoute);
app.use("/api/rooms", roomRoute);

// ================= 404 =================
app.use((req, res) => {
  res.status(404).json({
    message: "API Not Found"
  });
});

// ================= Start Server =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});