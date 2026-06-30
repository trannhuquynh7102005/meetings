import express from "express";

const router = express.Router();

// Lấy danh sách cuộc họp
router.get("/", (req, res) => {
    res.json([
        {
            id: 1,
            title: "Họp dự án",
            room: "Phòng A"
        }
    ]);
});

// Tạo cuộc họp
router.post("/", (req, res) => {
    res.json({
        message: "Meeting created"
    });
});

export default router;