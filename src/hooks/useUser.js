import { useState, useCallback, useEffect } from 'react';

// Default user data
const DEFAULT_USER = {
    name: 'User',
    email: 'user@videobelajar.id',
    phone: '+62-812-3456-7890',
    avatar: '/images/img_avatar.png'
};

// Key untuk localStorage
const USER_STORAGE_KEY = 'videobelajar_user_profile';

/**
 * Custom Hook untuk mengelola user profile
 * Menyimpan data user ke localStorage agar persisten
 */
export function useUser() {
    // State untuk data user - inisialisasi dari localStorage
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem(USER_STORAGE_KEY);
            if (savedUser) {
                return JSON.parse(savedUser);
            }
        } catch (err) {
            console.error('Error loading user from localStorage:', err);
        }
        return DEFAULT_USER;
    });

    // State untuk loading indicator
    const [loading, setLoading] = useState(false);

    // State untuk error handling
    const [error, setError] = useState(null);

    // Simpan ke localStorage setiap kali user berubah
    useEffect(() => {
        try {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
        } catch (err) {
            console.error('Error saving user to localStorage:', err);
        }
    }, [user]);

    // UPDATE - Mengupdate profil user
    const updateUser = useCallback(async (userData) => {
        try {
            setLoading(true);
            setError(null);

            // Simulasi API call dengan delay
            await new Promise(resolve => setTimeout(resolve, 500));

            // Update state (akan otomatis tersimpan ke localStorage via useEffect)
            setUser(userData);

            return { success: true, data: userData };
        } catch (err) {
            setError(err.message || 'Gagal mengupdate profil');
            console.error('Error updating user:', err);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    // RESET - Reset profil ke default
    const resetUser = useCallback(() => {
        setUser(DEFAULT_USER);
        localStorage.removeItem(USER_STORAGE_KEY);
    }, []);

    return {
        user,
        loading,
        error,
        updateUser,
        resetUser,
    };
}

export default useUser;
