import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const signup = async (user) => {
    const response = await axios.post(`${API_URL}/auth/signup`, user);
    return response.data;
};

export const login = async (user) => {
    const response = await axios.post(`${API_URL}/auth/login`, user);
    return response.data;
};

export const sendMessage = async (message) => {
    const response = await axios.post(`${API_URL}/chat/message`, message);
    return response.data;
};