import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const signup = (data) => API.post("/auth/signup", data);

export const login = (data) => API.post("/auth/login", data);

export const sendMessage = (message, email) =>
  API.post(`/chat?message=${message}&email=${email}`);

export const getHistory = (email) =>
  API.get(`/history?email=${email}`);