import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useUser } from '../hooks';
import { fetchCourses, addCourse, updateCourse, deleteCourse } from '../../store/redux/courseSlice';
import initialCourses from '../data/courses';

// Komponen Loading Spinner
function LoadingSpinner() {
    return (
        <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#8f3cff] border-t-transparent"></div>
        </div>
    );
}

// Komponen Error Message
function ErrorMessage({ message, onRetry }) {
    return (
        <div className="text-center py-12 bg-red-50 rounded-[10px] border border-red-200">
            <p className="text-lg text-red-600 font-medium">Terjadi Kesalahan</p>
            <p className="text-sm text-red-500 mt-1">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="mt-4 px-4 py-2 bg-red-500 text-white rounded-[8px] font-medium hover:bg-red-600 transition-colors"
                >
                    Coba Lagi
                </button>
            )}
        </div>
    );
}

// Komponen Form Edit Profil
function ProfileEditForm({ user, onSave, onCancel, loading }) {
    const [formData, setFormData] = useState(user);
    const [previewImage, setPreviewImage] = useState(user.avatar);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validasi ukuran file (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('Ukuran file maksimal 2MB');
                return;
            }
            // Validasi tipe file
            if (!file.type.startsWith('image/')) {
                alert('File harus berupa gambar');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
                setFormData(prev => ({ ...prev, avatar: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[16px] p-6 w-full max-w-md shadow-xl">
                <h2 className="text-xl font-bold text-[#222325] mb-6">Edit Profil</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Avatar Upload */}
                    <div className="flex flex-col items-center mb-2">
                        <div className="relative group">
                            <img
                                src={previewImage}
                                alt="Preview Avatar"
                                className="w-24 h-24 rounded-full object-cover border-4 border-[#8f3cff]/20"
                            />
                            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        </div>
                        <p className="text-xs text-[#666] mt-2">Klik foto untuk mengubah</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">Nama Lengkap</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-2.5 border border-[#e0e0e0] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] focus:border-transparent disabled:bg-gray-100"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-2.5 border border-[#e0e0e0] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] focus:border-transparent disabled:bg-gray-100"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">No. Telepon</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            disabled={loading}
                            className="w-full px-4 py-2.5 border border-[#e0e0e0] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] focus:border-transparent disabled:bg-gray-100"
                        />
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={loading}
                            className="flex-1 px-4 py-2.5 border border-[#e0e0e0] rounded-[10px] text-[#333] font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-4 py-2.5 rounded-[10px] font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                            style={{ background: 'linear-gradient(to right, #8f3cff, #7a2be6)', color: 'white' }}
                        >
                            {loading ? 'Menyimpan...' : 'Simpan'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// Komponen Form Tambah/Edit Kursus
function MyCourseForm({ course, onSave, onCancel, isEditing, availableCourses, loading }) {
    const [selectedCourseId, setSelectedCourseId] = useState(course?.id || '');
    const [notes, setNotes] = useState(course?.notes || '');
    const [progress, setProgress] = useState(course?.progress || 0);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditing) {
            // Untuk edit, kirim data yang sudah ada dengan perubahan
            onSave({
                ...course,
                notes,
                progress,
            });
        } else {
            // Untuk tambah, ambil data dari kursus yang dipilih
            const selectedCourse = availableCourses.find(c => c.id === parseInt(selectedCourseId));
            if (selectedCourse) {
                onSave({
                    ...selectedCourse,
                    notes,
                    progress,
                    enrolledAt: new Date().toISOString()
                });
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[10px] p-6 w-full max-w-md">
                <h2 className="text-xl font-bold text-[#222325] mb-4">
                    {isEditing ? 'Edit Kursus Saya' : 'Tambah Kursus Baru'}
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">Pilih Kursus</label>
                        <select
                            value={selectedCourseId}
                            onChange={(e) => setSelectedCourseId(e.target.value)}
                            required
                            disabled={isEditing || loading}
                            className="w-full px-4 py-2 border border-[#3a35411e] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] disabled:bg-gray-100"
                        >
                            <option value="">-- Pilih Kursus --</option>
                            {availableCourses.map(c => (
                                <option key={c.id} value={c.id}>{c.title}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">Progress (%)</label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            value={progress}
                            onChange={(e) => setProgress(parseInt(e.target.value) || 0)}
                            disabled={loading}
                            className="w-full px-4 py-2 border border-[#3a35411e] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] disabled:bg-gray-100"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">Catatan</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={3}
                            disabled={loading}
                            placeholder="Tulis catatan tentang kursus ini..."
                            className="w-full px-4 py-2 border border-[#3a35411e] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] resize-none disabled:bg-gray-100"
                        />
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={loading}
                            className="flex-1 px-4 py-2 border border-[#3a35411e] rounded-[8px] text-[#333] font-medium hover:bg-gray-100 transition-colors disabled:opacity-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-4 py-2.5 rounded-[10px] font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                            style={{ background: 'linear-gradient(to right, #8f3cff, #7a2be6)', color: 'white' }}
                        >
                            {loading ? 'Menyimpan...' : (isEditing ? 'Simpan' : 'Tambah')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// Modal Konfirmasi Hapus
function DeleteConfirmModal({ title, message, onConfirm, onCancel, loading }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[10px] p-6 w-full max-w-md">
                <h2 className="text-xl font-bold text-[#222325] mb-2">{title}</h2>
                <p className="text-[#333333ad] mb-6">{message}</p>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="flex-1 px-4 py-2 border border-[#3a35411e] rounded-[8px] text-[#333] font-medium hover:bg-gray-100 transition-colors disabled:opacity-50"
                    >
                        Batal
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="flex-1 px-4 py-2 bg-red-500 text-white rounded-[8px] font-medium hover:bg-red-600 transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Menghapus...' : 'Hapus'}
                    </button>
                </div>
            </div>
        </div>
    );
}

// Halaman Profil User
export default function UserProfile() {
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const { list: courses, status, error: coursesError } = useSelector(state => state.courses);
    const coursesLoading = status === 'loading';

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchCourses());
        }
    }, [status, dispatch]);

    const refreshCourses = () => dispatch(fetchCourses());

    const {
        user: userData,
        loading: userLoading,
        updateUser
    } = useUser();

    // STATE: Modal edit profil
    const [showEditProfile, setShowEditProfile] = useState(false);

    // STATE: Modal tambah/edit kursus
    const [showCourseForm, setShowCourseForm] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);

    // STATE: Modal konfirmasi hapus
    const [deletingCourse, setDeletingCourse] = useState(null);

    // STATE: Operation loading
    const [operationLoading, setOperationLoading] = useState(false);

    // CRUD: UPDATE profil user (menggunakan custom hook)
    const handleUpdateProfile = async (updatedData) => {
        setOperationLoading(true);
        const result = await updateUser(updatedData);
        setOperationLoading(false);

        if (result.success) {
            setShowEditProfile(false);
            alert('Profil berhasil diperbarui!');
        } else {
            alert('Gagal memperbarui profil: ' + result.error);
        }
    };

    // CRUD: ADD kursus (menggunakan API via custom hook)
    // CRUD: ADD kursus (menggunakan API via Redux)
    const handleAddCourse = async (courseData) => {
        setOperationLoading(true);
        try {
            await dispatch(addCourse(courseData)).unwrap();
            setShowCourseForm(false);
            alert('Kursus berhasil ditambahkan!');
        } catch (error) {
            alert('Gagal menambah kursus: ' + (error.message || 'Terjadi kesalahan'));
        } finally {
            setOperationLoading(false);
        }
    };

    // CRUD: UPDATE kursus (menggunakan API via Redux)
    const handleUpdateCourse = async (updatedCourse) => {
        setOperationLoading(true);
        try {
            await dispatch(updateCourse({ id: updatedCourse.id, updates: updatedCourse })).unwrap();
            setEditingCourse(null);
            setShowCourseForm(false);
            alert('Kursus berhasil diperbarui!');
        } catch (error) {
            alert('Gagal memperbarui kursus: ' + (error.message || 'Terjadi kesalahan'));
        } finally {
            setOperationLoading(false);
        }
    };

    // CRUD: DELETE kursus (menggunakan API via Redux)
    const handleDeleteCourse = async () => {
        if (deletingCourse) {
            setOperationLoading(true);
            try {
                await dispatch(deleteCourse(deletingCourse.id)).unwrap();
                setDeletingCourse(null);
                alert('Kursus berhasil dihapus!');
            } catch (error) {
                alert('Gagal menghapus kursus: ' + (error.message || 'Terjadi kesalahan'));
            } finally {
                setOperationLoading(false);
            }
        }
    };

    // Handler save course
    const handleSaveCourse = (courseData) => {
        if (editingCourse) {
            handleUpdateCourse(courseData);
        } else {
            handleAddCourse(courseData);
        }
    };

    // Kursus yang tersedia untuk ditambah (dari data lokal)
    const availableCourses = initialCourses.filter(
        c => !courses.some(mc => mc.id === c.id)
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#fdf3ff] to-[#f5e6ff]">
            {/* Header */}
            <header className="w-full bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
                <div className="max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex justify-between items-center py-4 md:py-5">
                        <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/beranda')}>
                            <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[28px] h-[26px] sm:w-[36px] sm:h-[32px]" />
                            <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[110px] h-[26px] sm:w-[150px] sm:h-[36px]" />
                        </div>
                        <button
                            onClick={() => navigate('/beranda')}
                            className="px-5 py-2.5 bg-[#8f3cff] text-white rounded-[10px] font-semibold hover:bg-[#7a2be6] transition-all hover:shadow-lg hover:scale-[1.02] flex items-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Kembali ke Beranda
                        </button>
                    </div>
                </div>
            </header>

            <main className="w-full max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12 py-8 md:py-12">
                {/* Profile Card */}
                <div className="bg-white rounded-[16px] shadow-[0_4px_24px_rgba(143,60,255,0.08)] border border-[#8f3cff]/10 p-6 md:p-10 mb-10">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
                        {/* Avatar */}
                        <div className="relative group cursor-pointer" onClick={() => setShowEditProfile(true)}>
                            <div className="absolute inset-0 bg-gradient-to-br from-[#8f3cff] to-[#6c2bbd] rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity"></div>
                            <img
                                src={userData.avatar}
                                alt="User Avatar"
                                className="relative w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-white shadow-lg"
                            />
                            {/* Camera overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                        </div>

                        {/* User Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-2xl md:text-3xl font-bold text-[#222325] mb-3">{userData.name}</h1>
                            <div className="space-y-1.5">
                                <p className="text-[#555] flex items-center justify-center md:justify-start gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#8f3cff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    {userData.email}
                                </p>
                                <p className="text-[#555] flex items-center justify-center md:justify-start gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#8f3cff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    {userData.phone}
                                </p>
                            </div>

                            <button
                                onClick={() => setShowEditProfile(true)}
                                className="mt-5 px-7 py-2.5 bg-gradient-to-r from-[#ffbd3a] to-[#f5a623] text-white rounded-[10px] font-semibold hover:shadow-lg hover:scale-[1.02] transition-all"
                            >
                                Edit Profil
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-4 md:gap-5">
                            <div className="text-center bg-gradient-to-br from-[#fdf3ff] to-[#f5e6ff] rounded-[14px] p-5 md:p-6 min-w-[110px] md:min-w-[120px] shadow-sm border border-[#8f3cff]/10">
                                <p className="text-3xl md:text-4xl font-bold text-[#8f3cff]">{courses.length}</p>
                                <p className="text-sm text-[#555] font-medium mt-1">Kursus</p>
                            </div>
                            <div className="text-center bg-gradient-to-br from-[#f0fff4] to-[#dcfce7] rounded-[14px] p-5 md:p-6 min-w-[110px] md:min-w-[120px] shadow-sm border border-[#3ecf4c]/10">
                                <p className="text-3xl md:text-4xl font-bold text-[#3ecf4c]">
                                    {courses.filter(c => c.progress === 100).length}
                                </p>
                                <p className="text-sm text-[#555] font-medium mt-1">Selesai</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Courses Section */}
                <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-[#222325]">
                            Kursus Saya
                        </h2>
                        <p className="text-[#666] mt-1">Kelola kursus yang Anda ikuti</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={refreshCourses}
                            disabled={coursesLoading}
                            className="px-5 py-2.5 border-2 border-[#8f3cff] text-[#8f3cff] rounded-[10px] font-semibold hover:bg-[#8f3cff] hover:text-white transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 ${coursesLoading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Refresh
                        </button>
                        <button
                            onClick={() => {
                                setEditingCourse(null);
                                setShowCourseForm(true);
                            }}
                            disabled={availableCourses.length === 0}
                            className="px-6 py-2.5 bg-gradient-to-r from-[#8f3cff] to-[#7a2be6] text-white rounded-[10px] font-bold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <span className="text-lg">+</span>
                            Tambah Kursus
                        </button>
                    </div>
                </div>

                {/* Loading State */}
                {coursesLoading && <LoadingSpinner />}

                {/* Error State */}
                {coursesError && !coursesLoading && (
                    <ErrorMessage message={coursesError} onRetry={refreshCourses} />
                )}

                {/* Course List */}
                {!coursesLoading && !coursesError && (
                    <>
                        {courses.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {courses.map(course => (
                                    <div
                                        key={course.id}
                                        className="bg-white border border-[#e8e8e8] rounded-[14px] overflow-hidden flex flex-col hover:shadow-[0_8px_30px_rgba(143,60,255,0.15)] transition-all duration-300 hover:-translate-y-1 group"
                                    >
                                        {/* Image */}
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={course.image || '/images/img_rectangle_22957.png'}
                                                alt={course.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute top-3 right-3">
                                                <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[#8f3cff] text-xs font-bold rounded-full shadow-sm">
                                                    {course.category || 'Umum'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5 flex-1 flex flex-col">
                                            <h3 className="text-lg font-bold text-[#222325] leading-tight mb-2 line-clamp-2 md:h-14">{course.title}</h3>
                                            <p className="text-sm text-[#666] mb-4 line-clamp-1">
                                                {course.instructor || 'Instruktur'} • {course.company || 'Company'}
                                            </p>

                                            <div className="mt-auto space-y-4">
                                                {/* Progress */}
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-[#666] font-medium">Progress</span>
                                                        <span className="font-bold text-[#8f3cff]">{course.progress || 0}%</span>
                                                    </div>
                                                    <div className="w-full bg-[#f0f0f0] rounded-full h-2">
                                                        <div
                                                            className="bg-gradient-to-r from-[#8f3cff] to-[#b366ff] h-2 rounded-full"
                                                            style={{ width: `${course.progress || 0}%` }}
                                                        />
                                                    </div>
                                                </div>

                                                {/* Buttons */}
                                                <div className="flex gap-2 pt-2 border-t border-gray-100">
                                                    <button
                                                        onClick={() => {
                                                            setEditingCourse(course);
                                                            setShowCourseForm(true);
                                                        }}
                                                        className="flex-1 py-2 bg-[#ffbd3a]/10 text-[#ffbd3a] text-sm font-bold rounded-lg hover:bg-[#ffbd3a] hover:text-white transition-colors"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => setDeletingCourse(course)}
                                                        className="flex-1 py-2 bg-red-50 text-red-500 text-sm font-bold rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-white rounded-[16px] border border-[#e8e8e8] shadow-sm">
                                <div className="w-16 h-16 mx-auto mb-4 bg-[#f5e6ff] rounded-full flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#8f3cff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <p className="text-xl text-[#333] font-medium">Belum ada kursus yang diikuti</p>
                                <p className="text-sm text-[#666] mt-2">Klik "Tambah Kursus" untuk mulai belajar</p>
                            </div>
                        )}
                    </>
                )}
            </main>

            {/* Edit Profile Modal */}
            {showEditProfile && (
                <ProfileEditForm
                    user={userData}
                    onSave={handleUpdateProfile}
                    onCancel={() => setShowEditProfile(false)}
                    loading={operationLoading || userLoading}
                />
            )}

            {/* Add/Edit Course Modal */}
            {showCourseForm && (
                <MyCourseForm
                    course={editingCourse}
                    onSave={handleSaveCourse}
                    onCancel={() => {
                        setShowCourseForm(false);
                        setEditingCourse(null);
                    }}
                    isEditing={!!editingCourse}
                    availableCourses={editingCourse ? [editingCourse] : availableCourses}
                    loading={operationLoading}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deletingCourse && (
                <DeleteConfirmModal
                    title="Hapus Kursus"
                    message={`Apakah Anda yakin ingin menghapus "${deletingCourse.title}" dari daftar kursus Anda?`}
                    onConfirm={handleDeleteCourse}
                    onCancel={() => setDeletingCourse(null)}
                    loading={operationLoading}
                />
            )}
        </div>
    );
}
