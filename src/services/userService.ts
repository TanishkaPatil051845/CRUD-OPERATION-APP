import axios from "axios";
import type { User } from "../types/user";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/users";

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createUser = async (data: User) =>
  axios.post(API_URL, data);

export const updateUser = async (id: number, data: User) =>
  axios.put(`${API_URL}/${id}`, data);

export const deleteUser = async (id: number) =>
  axios.delete(`${API_URL}/${id}`);
