import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourses, useUser } from '../hooks';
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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[10px] p-6 w-full max-w-md">
                <h2 className="text-xl font-bold text-[#222325] mb-4">Edit Profil</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium text-[#333] mb-1">Nama Lengkap</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-2 border border-[#3a35411e] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] disabled:bg-gray-100"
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
                            className="w-full px-4 py-2 border border-[#3a35411e] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] disabled:bg-gray-100"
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
                            className="w-full px-4 py-2 border border-[#3a35411e] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#8f3cff] disabled:bg-gray-100"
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
                            style={{ backgroundColor: '#8f3cff', color: 'white' }}
                            className="flex-1 px-4 py-2 rounded-[8px] font-medium hover:opacity-90 transition-colors disabled:opacity-50"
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
                            style={{ backgroundColor: '#8f3cff', color: 'white' }}
                            className="flex-1 px-4 py-2 rounded-[8px] font-medium hover:opacity-90 transition-colors disabled:opacity-50"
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

    // Custom hooks untuk API calls
    const {
        courses,
        loading: coursesLoading,
        error: coursesError,
        addCourse,
        updateCourse,
        deleteCourse,
        refreshCourses
    } = useCourses();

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
    const handleAddCourse = async (courseData) => {
        setOperationLoading(true);
        const result = await addCourse(courseData);
        setOperationLoading(false);

        if (result.success) {
            setShowCourseForm(false);
            alert('Kursus berhasil ditambahkan!');
        } else {
            alert('Gagal menambah kursus: ' + result.error);
        }
    };

    // CRUD: UPDATE kursus (menggunakan API via custom hook)
    const handleUpdateCourse = async (updatedCourse) => {
        setOperationLoading(true);
        const result = await updateCourse(updatedCourse.id, updatedCourse);
        setOperationLoading(false);

        if (result.success) {
            setEditingCourse(null);
            setShowCourseForm(false);
            alert('Kursus berhasil diperbarui!');
        } else {
            alert('Gagal memperbarui kursus: ' + result.error);
        }
    };

    // CRUD: DELETE kursus (menggunakan API via custom hook)
    const handleDeleteCourse = async () => {
        if (deletingCourse) {
            setOperationLoading(true);
            const result = await deleteCourse(deletingCourse.id);
            setOperationLoading(false);

            if (result.success) {
                setDeletingCourse(null);
                alert('Kursus berhasil dihapus!');
            } else {
                alert('Gagal menghapus kursus: ' + result.error);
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
        <div className="min-h-screen bg-[#fdf3ff]">
            {/* Header */}
            <header className="w-full max-w-[1198px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4 md:py-6">
                    <div className="flex items-center cursor-pointer" onClick={() => navigate('/beranda')}>
                        <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[24px] h-[22px] sm:w-[32px] sm:h-[28px]" />
                        <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[100px] h-[24px] sm:w-[140px] sm:h-[33px]" />
                    </div>
                    <button
                        onClick={() => navigate('/beranda')}
                        className="px-4 py-2 bg-[#8f3cff] text-white rounded-[8px] font-medium hover:bg-[#7a2be6] transition-colors"
                    >
                        Kembali ke Beranda
                    </button>
                </div>
            </header>

            <main className="w-full max-w-[1198px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                {/* Profile Card */}
                <div className="bg-white rounded-[10px] border border-[#3a35411e] p-6 mb-8">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                        {/* Avatar */}
                        <div className="relative">
                            <img
                                src={userData.avatar}
                                alt="User Avatar"
                                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#8f3cff]"
                            />
                        </div>

                        {/* User Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-2xl md:text-3xl font-bold text-[#222325]">{userData.name}</h1>
                            <p className="text-[#333333ad] mt-1">{userData.email}</p>
                            <p className="text-[#333333ad]">{userData.phone}</p>

                            <button
                                onClick={() => setShowEditProfile(true)}
                                className="mt-4 px-6 py-2 bg-[#ffbd3a] text-white rounded-[8px] font-medium hover:bg-[#e5a934] transition-colors"
                            >
                                Edit Profil
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-4">
                            <div className="text-center bg-[#fdf3ff] rounded-[10px] p-4 min-w-[100px]">
                                <p className="text-2xl font-bold text-[#8f3cff]">{courses.length}</p>
                                <p className="text-sm text-[#333333ad]">Kursus</p>
                            </div>
                            <div className="text-center bg-[#fdf3ff] rounded-[10px] p-4 min-w-[100px]">
                                <p className="text-2xl font-bold text-[#3ecf4c]">
                                    {courses.filter(c => c.progress === 100).length}
                                </p>
                                <p className="text-sm text-[#333333ad]">Selesai</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Courses Section */}
                <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-[#222325]">Kursus Saya</h2>
                        <p className="text-[#333333ad]">Kelola kursus yang Anda ikuti (Data dari API)</p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={refreshCourses}
                            disabled={coursesLoading}
                            className="px-4 py-3 border border-[#8f3cff] text-[#8f3cff] rounded-[10px] font-medium hover:bg-[#8f3cff]/10 transition-colors disabled:opacity-50"
                        >
                            🔄 Refresh
                        </button>
                        <button
                            onClick={() => {
                                setEditingCourse(null);
                                setShowCourseForm(true);
                            }}
                            disabled={availableCourses.length === 0}
                            className="px-6 py-3 bg-[#8f3cff] text-white rounded-[10px] font-bold hover:bg-[#7a2be6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <span className="text-xl">+</span>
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
                            <div className="grid gap-4">
                                {courses.map(course => (
                                    <div
                                        key={course.id}
                                        className="bg-white border border-[#3a35411e] rounded-[10px] p-4 flex flex-col md:flex-row gap-4"
                                    >
                                        {/* Course Image */}
                                        <img
                                            src={course.image || '/images/img_rectangle_22957.png'}
                                            alt={course.title}
                                            className="w-full md:w-48 h-32 object-cover rounded-[8px]"
                                        />

                                        {/* Course Info */}
                                        <div className="flex-1">
                                            <span className="inline-block px-2 py-1 bg-[#8f3cff]/10 text-[#8f3cff] text-xs font-medium rounded-full mb-2">
                                                {course.category || 'Umum'}
                                            </span>
                                            <h3 className="text-lg font-semibold text-[#222325]">{course.title}</h3>
                                            <p className="text-sm text-[#333333ad] mt-1">
                                                {course.instructor || 'Instruktur'} • {course.company || 'Company'}
                                            </p>

                                            {/* Progress Bar */}
                                            <div className="mt-3">
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="text-[#333333ad]">Progress</span>
                                                    <span className="font-medium text-[#8f3cff]">{course.progress || 0}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-[#8f3cff] h-2 rounded-full transition-all"
                                                        style={{ width: `${course.progress || 0}%` }}
                                                    />
                                                </div>
                                            </div>

                                            {course.notes && (
                                                <p className="text-sm text-[#333333ad] mt-2 italic">"{course.notes}"</p>
                                            )}
                                        </div>

                                        {/* Actions */}
                                        <div className="flex md:flex-col gap-2 justify-end">
                                            <button
                                                onClick={() => {
                                                    setEditingCourse(course);
                                                    setShowCourseForm(true);
                                                }}
                                                className="px-4 py-2 bg-[#ffbd3a] text-white text-sm font-medium rounded-[6px] hover:bg-[#e5a934] transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => setDeletingCourse(course)}
                                                className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-[6px] hover:bg-red-600 transition-colors"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-white rounded-[10px] border border-[#3a35411e]">
                                <p className="text-lg text-[#333333ad]">Belum ada kursus yang diikuti</p>
                                <p className="text-sm text-[#333333ad] mt-1">Klik "Tambah Kursus" untuk mulai belajar</p>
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
