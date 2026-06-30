import axios from "axios";

// URL backend
const API = "http://localhost:5000/api/rooms";

// GET ALL
export const getRooms = () => axios.get(API);

// CREATE
export const createRoom = (data) => axios.post(API, data);

// UPDATE
export const updateRoom = (id, data) =>
  axios.put(`${API}/${id}`, data);

// DELETE
export const deleteRoom = (id) =>
  axios.delete(`${API}/${id}`);