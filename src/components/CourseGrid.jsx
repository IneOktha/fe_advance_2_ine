import React, { useState } from "react";
import { courseService } from "../services/api";

export default function CourseGrid({ courses, onSelectCategory, myCourses = [], onCourseAdded }) {
  const [addingCourseId, setAddingCourseId] = useState(null);

  // Fungsi untuk menambah kursus ke "Kursus Saya" via API
  const handleAddToMyCourses = async (course) => {
    // Cek apakah sudah ada di kursus saya
    if (myCourses.some(c => c.id === course.id || c.title === course.title)) {
      alert('Kursus ini sudah ada di daftar Anda!');
      return;
    }

    setAddingCourseId(course.id);

    try {
      const newCourse = await courseService.createCourse({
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
      });

      alert(`"${course.title}" berhasil ditambahkan ke Kursus Saya!`);

      // Callback untuk refresh data jika disediakan
      if (typeof onCourseAdded === 'function') {
        onCourseAdded(newCourse);
      }
    } catch (error) {
      console.error('Error adding course:', error);
      alert('Gagal menambahkan kursus: ' + (error.message || 'Terjadi kesalahan'));
    } finally {
      setAddingCourseId(null);
    }
  };

  // Cek apakah kursus sudah ada di "Kursus Saya"
  const isInMyCourses = (courseId, courseTitle) => {
    return myCourses.some(c => c.id === courseId || c.title === courseTitle);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
      {courses.map((course) => (
        <div
          key={course.id}
          className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow"
        >
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]"
          />

          <div className="flex flex-col gap-1 md:gap-[2px]">
            <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial">
              {course.title}
            </h3>
            <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial line-clamp-2">
              {course.description}
            </p>
          </div>

          <div className="flex gap-2 md:gap-[10px] items-center">
            <img
              src={course.avatar}
              alt={`${course.instructor} avatar`}
              className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover"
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
                className="flex-1 px-3 py-2 rounded-[8px] bg-gray-300 text-gray-600 text-xs md:text-[12px] font-bold cursor-not-allowed"
              >
                ✓ Sudah Ditambahkan
              </button>
            ) : (
              <button
                onClick={() => handleAddToMyCourses(course)}
                disabled={addingCourseId === course.id}
                className="flex-1 px-3 py-2 rounded-[8px] bg-[#8f3cff] text-white text-xs md:text-[12px] font-bold hover:bg-[#6c2bbd] transition-colors disabled:opacity-50"
              >
                {addingCourseId === course.id ? 'Menambahkan...' : '+ Tambah ke Kursus Saya'}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
