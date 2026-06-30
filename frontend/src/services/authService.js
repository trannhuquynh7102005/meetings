import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// Đăng nhập
export const login = async (data) => {
    const response = await axios.post(
        `${API_URL}/login`,
        data,
        {
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    return response;
};