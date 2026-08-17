import axios from "axios";

const api = axios.create({
    baseURL: "https://talentsync-backend-7ppg.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;