import apiClient from './axiosConfig';

// Course Service - Mengelola semua API calls untuk courses
const courseService = {
    // GET - Mengambil semua courses
    getAllCourses: async () => {
        const response = await apiClient.get('/courses');
        return response.data;
    },

    // GET - Mengambil course berdasarkan ID
    getCourseById: async (id) => {
        const response = await apiClient.get(`/courses/${id}`);
        return response.data;
    },

    // POST - Membuat course baru (ADD)
    createCourse: async (courseData) => {
        const response = await apiClient.post('/courses', courseData);
        return response.data;
    },

    // PUT - Mengupdate course (UPDATE)
    updateCourse: async (id, courseData) => {
        const response = await apiClient.put(`/courses/${id}`, courseData);
        return response.data;
    },

    // DELETE - Menghapus course
    deleteCourse: async (id) => {
        const response = await apiClient.delete(`/courses/${id}`);
        return response.data;
    },
};

export default courseService;
