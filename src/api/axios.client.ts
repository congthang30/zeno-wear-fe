import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'http://localhost:9000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor cho request (gắn token nếu có)
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor cho response (xử lý lỗi chung)
axiosClient.interceptors.response.use(
  (response) => {
    return response.data; // Thường axios trả về bọc trong data
  },
  (error) => {
    // Xử lý chung ví dụ lỗi Auth 401 thì logout
    return Promise.reject(error);
  }
);

export default axiosClient;
