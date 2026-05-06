// src/api/axiosInstance.ts
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/',
  timeout: 0,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;