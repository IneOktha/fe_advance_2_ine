import { useState, useCallback } from 'react';

/**
 * Custom Hook untuk mengelola user profile
 * Menyimpan data user secara lokal (bisa diubah ke API jika ada endpoint)
 */
export function useUser() {
    // State untuk data user
    const [user, setUser] = useState({
        name: 'User',
        email: 'user@videobelajar.id',
        phone: '+62-812-3456-7890',
        avatar: '/images/img_avatar.png'
    });

    // State untuk loading indicator
    const [loading, setLoading] = useState(false);

    // State untuk error handling
    const [error, setError] = useState(null);

    // UPDATE - Mengupdate profil user
    const updateUser = useCallback(async (userData) => {
        try {
            setLoading(true);
            setError(null);

            // Simulasi API call dengan delay
            await new Promise(resolve => setTimeout(resolve, 500));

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

    return {
        user,
        loading,
        error,
        updateUser,
    };
}

export default useUser;
