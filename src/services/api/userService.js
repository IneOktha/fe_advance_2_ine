import apiClient from './axiosConfig';

// User Service - Mengelola API calls untuk user profile
const userService = {
    // GET - Mengambil data user
    getUser: async () => {
        try {
            const response = await apiClient.get('/user');
            return response.data;
        } catch (error) {
            // Jika endpoint tidak ada, return null
            console.warn('User API endpoint not available, using localStorage');
            return null;
        }
    },

    // PUT - Mengupdate user profile
    updateUser: async (userData) => {
        try {
            const response = await apiClient.put('/user', userData);
            return response.data;
        } catch (error) {
            // Jika endpoint tidak ada, return the updated data
            console.warn('User API endpoint not available, using localStorage');
            return userData;
        }
    },
};

export default userService;
