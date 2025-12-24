import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourses, addCourse } from "../../store/redux/courseSlice";

// Komponen Notifikasi
function Notification({ show, message, type, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className={`
        pointer-events-auto
        px-8 py-5 rounded-[14px] shadow-[0_8px_32px_rgba(0,0,0,0.15)]
        flex items-center gap-4 max-w-md
        animate-[fadeInUp_0.3s_ease-out]
        ${type === 'success'
          ? 'bg-gradient-to-r from-[#3ecf4c] to-[#2db83d] text-white'
          : type === 'error'
            ? 'bg-gradient-to-r from-red-500 to-red-600 text-white'
            : 'bg-gradient-to-r from-[#8f3cff] to-[#7a2be6] text-white'
        }
      `}>
        {type === 'success' && (
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
        {type === 'error' && (
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        )}
        {type === 'warning' && (
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        )}
        <div className="flex-1">
          <p className="font-semibold text-[15px] leading-relaxed">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition-colors flex-shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default function CourseGrid({ courses: propCourses, onSelectCategory, myCourses = [], onCourseAdded }) {
  const [addingCourseId, setAddingCourseId] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const dispatch = useDispatch();
  const { list: reduxCourses, status } = useSelector(state => state.courses);

  // Gunakan propCourses jika tersedia, otherwise fallback ke reduxCourses
  const courses = propCourses && propCourses.length > 0 ? propCourses : reduxCourses;

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCourses());
    }
  }, [status, dispatch]);

  // Fungsi untuk menampilkan notifikasi
  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
  };

  const closeNotification = () => {
    setNotification({ show: false, message: '', type: 'success' });
  };

  // Fungsi untuk menambah kursus ke "Kursus Saya" via API
  const handleAddToMyCourses = async (course) => {
    if (myCourses.some(c => c.id === course.id || c.title === course.title)) {
      showNotification('Kursus ini sudah ada di daftar Anda!', 'warning');
      return;
    }
    setAddingCourseId(course.id);
    try {
      const newCourse = await dispatch(addCourse({
        title: course.title,
        description: course.description,
        category: course.category,
        instructor: course.instructor,
        company: course.company,
        price: course.price,
        image: course.image,
        avatar: course.avatar,
        rating: course.rating,
        reviewCount: course.reviewCount,
        progress: "0",
        notes: ""
      })).unwrap();
      showNotification(`"${course.title}" berhasil ditambahkan ke Kursus Saya!`, 'success');
      if (typeof onCourseAdded === 'function') {
        onCourseAdded(newCourse);
      }
    } catch (error) {
      console.error('Error adding course:', error);
      showNotification('Gagal menambahkan kursus: ' + (error.message || 'Terjadi kesalahan'), 'error');
    } finally {
      setAddingCourseId(null);
    }
  };

  // Cek apakah kursus sudah ada di "Kursus Saya"
  const isInMyCourses = (courseId, courseTitle) => {
    return myCourses.some(c => c.id === courseId || c.title === courseTitle);
  };

  // Array gambar default untuk fallback
  const defaultImages = [
    '/images/img_rectangle_22957.png',
    '/images/img_rectangle_22957_1.png',
    '/images/img_rectangle_22957_2.png',
    '/images/img_rectangle_22957_3.png',
    '/images/img_rectangle_22957_4.png',
    '/images/img_rectangle_22957_5.png',
    '/images/img_rectangle_22957_6.png',
    '/images/img_rectangle_22957_7.png'
  ];

  const getImageUrl = (course, index) => {
    if (course.image && course.image.trim() !== '') {
      return course.image;
    }
    return defaultImages[index % defaultImages.length];
  };

  // Array avatar default untuk fallback
  const defaultAvatars = [
    '/images/img_avatar_40x40.png',
    '/images/img_avatar_1.png',
    '/images/img_avatar_2.png',
    '/images/img_avatar_3.png',
    '/images/img_avatar_4.png',
    '/images/img_avatar_5.png',
    '/images/img_avatar_6.png',
    '/images/img_avatar_7.png'
  ];

  const getAvatarUrl = (course, index) => {
    if (course.avatar && course.avatar.trim() !== '') {
      return course.avatar;
    }
    return defaultAvatars[index % defaultAvatars.length];
  };

  return (
    <>
      {/* Notifikasi */}
      <Notification
        show={notification.show}
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 w-full">
        {courses.map((course, index) => (
          <div
            key={course.id}
            className="bg-white border border-[#e8e8e8] rounded-[14px] p-4 md:p-5 flex flex-col gap-3 hover:shadow-[0_4px_20px_rgba(143,60,255,0.1)] hover:border-[#8f3cff]/20 transition-all group"
          >
            <div className="relative overflow-hidden rounded-[10px]">
              <img
                src={getImageUrl(course, index)}
                alt={course.title}
                className="w-full h-[140px] sm:h-[160px] md:h-[192px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2">
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[#8f3cff] text-xs font-semibold rounded-full shadow-sm">
                  {course.category || 'Umum'}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1 md:gap-[2px]">
              <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial">
                {course.title}
              </h3>
              <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial line-clamp-2">
                {course.description}
              </p>
            </div>

            <div className="flex gap-3 items-center mt-1">
              <img
                src={getAvatarUrl(course, index)}
                alt={`${course.instructor} avatar`}
                className="w-[36px] h-[36px] md:w-[42px] md:h-[42px] rounded-full object-cover border-2 border-[#f0f0f0]"
              />
              <div className="flex flex-col flex-1">
                <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial">
                  {course.instructor}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial">
                    {course.role}
                  </span>
                  <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial">
                    di
                  </span>
                  <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial">
                    {course.company}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => {
                      if (i < Math.floor(course.rating)) {
                        return <img key={i} src="/images/img_star.svg" alt="star" className="w-[12px] h-[12px] md:w-[14px] md:h-[14px]" />;
                      } else if (i < course.rating) {
                        return <img key={i} src="/images/img_star_black_900.svg" alt="half-star" className="w-[12px] h-[12px] md:w-[14px] md:h-[14px]" />;
                      } else {
                        return <img key={i} src="/images/img_star_gray_800.svg" alt="empty-star" className="w-[12px] h-[12px] md:w-[14px] md:h-[14px]" />;
                      }
                    })}
                  </div>
                </div>
                <span className="text-xs md:text-xs font-medium underline text-[#333333ad] font-arial">
                  {course.rating} ({course.reviewCount})
                </span>
              </div>
              <span className="text-sm md:text-[18px] font-semibold text-[#3ecf4c] font-arial">
                {course.price}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-1">
              {isInMyCourses(course.id, course.title) ? (
                <button
                  disabled
                  className="flex-1 px-3 py-2.5 rounded-[8px] bg-[#e8e8e8] text-[#666] text-xs md:text-[13px] font-semibold cursor-not-allowed flex items-center justify-center gap-1.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Sudah Ditambahkan
                </button>
              ) : (
                <button
                  onClick={() => handleAddToMyCourses(course)}
                  disabled={addingCourseId === course.id}
                  className="flex-1 px-3 py-2.5 rounded-[8px] bg-[#8f3cff] text-white text-xs md:text-[13px] font-semibold hover:bg-[#7a2be6] transition-all hover:shadow-md disabled:opacity-50 flex items-center justify-center gap-1.5"
                >
                  {addingCourseId === course.id ? (
                    <>
                      <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Menambahkan...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Tambah ke Kursus Saya
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
