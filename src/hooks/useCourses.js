import { useState, useEffect, useCallback } from 'react';
import { courseService } from '../services/api';

/**
 * Custom Hook untuk mengelola courses dengan API
 * Menyediakan state dan fungsi CRUD untuk courses
 */
export function useCourses() {
    // State untuk menyimpan data courses
    const [courses, setCourses] = useState([]);

    // State untuk loading indicator
    const [loading, setLoading] = useState(true);

    // State untuk error handling
    const [error, setError] = useState(null);

    // GET - Mengambil semua courses dari API
    const fetchCourses = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await courseService.getAllCourses();
            setCourses(data);
        } catch (err) {
            setError(err.message || 'Gagal mengambil data kursus');
            console.error('Error fetching courses:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    // ADD - Menambah course baru
    const addCourse = useCallback(async (courseData) => {
        try {
            setLoading(true);
            setError(null);
            const newCourse = await courseService.createCourse(courseData);
            setCourses(prev => [...prev, newCourse]);
            return { success: true, data: newCourse };
        } catch (err) {
            setError(err.message || 'Gagal menambah kursus');
            console.error('Error adding course:', err);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    // UPDATE - Mengupdate course yang ada
    const updateCourse = useCallback(async (id, courseData) => {
        try {
            setLoading(true);
            setError(null);
            const updatedCourse = await courseService.updateCourse(id, courseData);
            setCourses(prev =>
                prev.map(course => course.id === id ? updatedCourse : course)
            );
            return { success: true, data: updatedCourse };
        } catch (err) {
            setError(err.message || 'Gagal mengupdate kursus');
            console.error('Error updating course:', err);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    // DELETE - Menghapus course
    const deleteCourse = useCallback(async (id) => {
        try {
            setLoading(true);
            setError(null);
            await courseService.deleteCourse(id);
            setCourses(prev => prev.filter(course => course.id !== id));
            return { success: true };
        } catch (err) {
            setError(err.message || 'Gagal menghapus kursus');
            console.error('Error deleting course:', err);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch courses saat component mount
    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    return {
        courses,
        loading,
        error,
        addCourse,
        updateCourse,
        deleteCourse,
        refreshCourses: fetchCourses,
    };
}

export default useCourses;
