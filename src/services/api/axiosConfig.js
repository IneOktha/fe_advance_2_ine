import axios from 'axios';

// Membuat Axios instance dengan konfigurasi default
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 detik timeout
});

// Request Interceptor
// Digunakan untuk: logging, menambah headers, otorisasi
apiClient.interceptors.request.use(
    (config) => {
        // Log request untuk debugging
        console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);

        // Contoh: Menambah Authorization header jika ada token
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }

        return config;
    },
    (error) => {
        console.error('[API Request Error]', error);
        return Promise.reject(error);
    }
);

// Response Interceptor
// Digunakan untuk: logging, error handling terpusat
apiClient.interceptors.response.use(
    (response) => {
        // Log response untuk debugging
        console.log(`[API Response] ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        // Error handling terpusat
        console.error('[API Response Error]', error.response?.status, error.message);

        // Handle error berdasarkan status code
        if (error.response) {
            switch (error.response.status) {
                case 400:
                    console.error('Bad Request - Data tidak valid');
                    break;
                case 401:
                    console.error('Unauthorized - Silakan login kembali');
                    break;
                case 404:
                    console.error('Not Found - Data tidak ditemukan');
                    break;
                case 500:
                    console.error('Server Error - Terjadi kesalahan server');
                    break;
                default:
                    console.error('Error:', error.response.status);
            }
        } else if (error.request) {
            console.error('Network Error - Tidak dapat terhubung ke server');
        }

        return Promise.reject(error);
    }
);

export default apiClient;
