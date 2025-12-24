import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import '../styles/beranda.css';
import courses from '../data/courses';
import CourseGrid from '../components/CourseGrid';
import { fetchCourses } from '../../store/redux/courseSlice';

const Beranda = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // Menggunakan Redux useSelector untuk mengambil data dari state
  const { list: myCourses, status } = useSelector((state) => state.courses);

  // Fetch courses dari API saat komponen mount
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCourses());
    }
  }, [dispatch, status]);


  const [activeCategory, setActiveCategory] = useState(() => {
    const params = new URLSearchParams(location.search);
    const allowed = new Set(['all', 'Pemasaran', 'Desain', 'Pengembangan Diri', 'Bisnis']);
    const initial = params.get('category');
    return allowed.has(initial) ? initial : 'all';
  });

  // Filter courses berdasarkan kategori
  const filteredCourses =
    activeCategory === "all"
      ? courses
      : courses.filter((course) => course.category === activeCategory);
  const displayedCourses = filteredCourses.length ? filteredCourses : courses;

  useEffect(() => {
    // Newsletter form submission
    const subscribeBtn = document.getElementById('19:2658');
    const emailInput = document.getElementById('19:2656');

    if (subscribeBtn && emailInput) {
      subscribeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const email = emailInput.value.trim();

        if (email && email.includes('@')) {
          alert('Terima kasih! Email Anda telah terdaftar untuk newsletter.');
          emailInput.value = '';
        } else {
          alert('Mohon masukkan email yang valid.');
        }
      });
    }

    const findCourseBtn = document.getElementById('find-course-btn');
    const courseSection = document.getElementById('19:1917'); // h2 Koleksi Video Pembelajaran Unggulan
    if (findCourseBtn && courseSection) {
      findCourseBtn.addEventListener('click', function () {
        courseSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Logout button functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        navigate('/');
      });
    }
  }, [navigate]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat) {
      const el = document.getElementById('19:1917');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.search]);

  return (
    <div className="bg-gradient-to-b from-[#fdf3ff] to-[#f5e6ff] font-arial min-h-screen">
      {/* Header */}
      <header className="w-full bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50" id="19_1881_127_26_1198_56">
        <div className="max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center py-4 md:py-5" id="19:1904">
            <div className="flex items-center gap-1" id="19:1904">
              <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[28px] h-[26px] sm:w-[36px] sm:h-[32px] md:w-[42px] md:h-[38px]" id="19:1890" />
              <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[110px] h-[26px] sm:w-[150px] sm:h-[36px] md:w-[180px] md:h-[42px] self-center" id="19:1883" />
            </div>
            <div className="flex items-center gap-3">
              <button className="btn-logout" id="logout-btn">
                Logout
              </button>
              <button
                onClick={() => navigate('/profile')}
                className="w-[38px] h-[38px] md:w-[48px] md:h-[48px] rounded-full overflow-hidden cursor-pointer ring-2 ring-[#8f3cff]/30 hover:ring-[#8f3cff] hover:ring-4 transition-all hover:scale-105 shadow-md"
                id="19:1905"
              >
                <img src="/images/img_avatar.png" alt="User avatar" className="w-full h-full object-cover" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full">
        {/* Hero Section */}
        <section className="w-full max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12 mb-16 md:mb-24 pt-8 md:pt-12" id="19_1881_114_137_1198_420">
          <div className="relative w-full rounded-[16px] overflow-hidden shadow-[0_8px_32px_rgba(143,60,255,0.2)]" style={{ backgroundImage: 'url("/images/img_.png")', backgroundSize: 'cover', backgroundPosition: 'center' }} id="19:1907">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/85 to-purple-800/85"></div>
            <div className="relative z-10 flex flex-col items-center justify-center px-8 sm:px-12 md:px-[72px] py-14 sm:py-20 md:py-[72px] text-center">
              <div className="flex flex-col gap-4 md:gap-[16px] items-center w-full max-w-4xl">
                <h1 className="text-[26px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-bold leading-tight text-white font-arial drop-shadow-md" id="19:1909">
                  Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
                </h1>
                <p className="text-sm sm:text-base md:text-[17px] font-medium leading-relaxed text-white/90 font-arial max-w-3xl" id="19:1910">
                  Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
                </p>
              </div>
              <button className="mt-8 md:mt-10 bg-gradient-to-r from-[#ffbd3a] to-[#f5a623] text-white font-bold text-sm md:text-[17px] px-8 md:px-[32px] py-3 md:py-[14px] rounded-full hover:shadow-lg hover:scale-[1.03] transition-all font-arial" id="find-course-btn">
                Temukan Video Course untuk Dipelajari!
              </button>
            </div>
          </div>
        </section>

        {/* Course Collection Section */}
        <section className="w-full max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12 mb-16 md:mb-24" id="19_1881_114_622_1198_1532">
          {/* Section Header */}
          <div className="flex flex-col gap-8 md:gap-[40px] items-center mb-10 md:mb-14">
            <div className="flex flex-col items-start w-full" id="19:1916">
              <h2 className="text-[22px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-bold leading-tight text-[#222325] font-arial mb-3" id="19:1917">
                Koleksi Video Pembelajaran Unggulan
              </h2>
              <p className="text-sm md:text-[17px] font-medium leading-relaxed text-[#555] font-arial" id="19:1918">
                Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
              </p>
            </div>

            {/* Category Navigation */}
            <div className="flex flex-wrap gap-3 md:gap-4 items-center w-full bg-white/60 backdrop-blur-sm rounded-[14px] p-4 md:p-5 shadow-sm" id="19_1881_115_729_1196_52">
              <div className={`flex flex-col gap-2 items-start category-item ${activeCategory === 'all' ? 'active' : ''}`} id="19_1881_115_741_98_40">
                <button className={`text-sm md:text-[16px] font-semibold font-arial category-tab px-4 py-2 rounded-full transition-all ${activeCategory === 'all' ? 'text-white bg-[#8f3cff] shadow-md' : 'text-[#555] hover:text-[#8f3cff] hover:bg-[#8f3cff]/10'}`} onClick={() => setActiveCategory('all')} id="19:1923">
                  Semua Kelas
                </button>
              </div>
              <div className={`flex flex-col gap-2 items-start category-item ${activeCategory === 'Pemasaran' ? 'active' : ''}`} id="category-marketing">
                <button className={`text-sm md:text-[16px] font-semibold font-arial category-tab px-4 py-2 rounded-full transition-all ${activeCategory === 'Pemasaran' ? 'text-white bg-[#8f3cff] shadow-md' : 'text-[#555] hover:text-[#8f3cff] hover:bg-[#8f3cff]/10'}`} onClick={() => setActiveCategory('Pemasaran')} id="19:1928">
                  Pemasaran
                </button>
              </div>
              <div className={`flex flex-col gap-2 items-start category-item ${activeCategory === 'Desain' ? 'active' : ''}`} id="category-design">
                <button className={`text-sm md:text-[16px] font-semibold font-arial category-tab px-4 py-2 rounded-full transition-all ${activeCategory === 'Desain' ? 'text-white bg-[#8f3cff] shadow-md' : 'text-[#555] hover:text-[#8f3cff] hover:bg-[#8f3cff]/10'}`} onClick={() => setActiveCategory('Desain')} id="19:1933">
                  Desain
                </button>
              </div>
              <div className={`flex flex-col gap-2 items-start category-item ${activeCategory === 'Pengembangan Diri' ? 'active' : ''}`} id="category-development">
                <button className={`text-sm md:text-[16px] font-semibold font-arial category-tab px-4 py-2 rounded-full transition-all ${activeCategory === 'Pengembangan Diri' ? 'text-white bg-[#8f3cff] shadow-md' : 'text-[#555] hover:text-[#8f3cff] hover:bg-[#8f3cff]/10'}`} onClick={() => setActiveCategory('Pengembangan Diri')} id="19:1938">
                  Pengembangan Diri
                </button>
              </div>
              <div className={`flex flex-col gap-2 items-start category-item ${activeCategory === 'Bisnis' ? 'active' : ''}`} id="category-business">
                <button className={`text-sm md:text-[16px] font-semibold font-arial category-tab px-4 py-2 rounded-full transition-all ${activeCategory === 'Bisnis' ? 'text-white bg-[#8f3cff] shadow-md' : 'text-[#555] hover:text-[#8f3cff] hover:bg-[#8f3cff]/10'}`} onClick={() => setActiveCategory('Bisnis')} id="19:1943">
                  Bisnis
                </button>
              </div>
            </div>
          </div>

          {/* Course Grid */}
          <CourseGrid
            courses={displayedCourses}
            myCourses={myCourses}
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              const el = document.getElementById('19:1917');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          />
          <div className="hidden" id="19_1881_115_813_1200_1342">
            {/* Course Card 1 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[10px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1946">
              <img src="/images/img_rectangle_22957.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1946;476:11678" />

              <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1946;476:11679">
                <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1946;476:11680">
                  Digital Marketing Mastery
                </h3>
                <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1946;476:11681">
                  Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                </p>
              </div>

              <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1946;476:11682">
                <img src="/images/img_avatar_40x40.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1946;476:11683" />
                <div className="flex flex-col flex-1" id="I19:1946;476:11684">
                  <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1946;476:11685">Jenna Ortega</span>
                  <div className="flex items-center gap-1" id="I19:1946;476:11686">
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1946;476:11687">Senior Accountant</span>
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1946;476:11688">di</span>
                    <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1946;476:11689">Gojek</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center" id="I19:1946;517:28357">
                <div className="flex items-center gap-2" id="I19:1946;517:28358">
                  <div className="flex items-center gap-1" id="I19:1946;517:28359">
                    <div className="flex gap-1">
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1946;517:28360">3.5 (86)</span>
                </div>
                <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1946;476:11694">Rp 300K</span>
              </div>
            </div>

            {/* Course Card 2 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1947">
              <img src="/images/img_rectangle_22957_192x344.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1947;476:11678" />

              <div className="flex flex-col gap-1 md:gap-[2px]" id="19_1881_543_1039_344_186">
                <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1947;476:11680">
                  Content Marketing Strategi
                </h3>
                <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1947;476:11681">
                  Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                </p>
              </div>

              <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1946;476:11682:1758147455712">
                <img src="/images/img_avatar_1.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1947;476:11683" />
                <div className="flex flex-col flex-1" id="I19:1947;476:11682">
                  <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1947;476:11685">Jenna Ortega</span>
                  <div className="flex items-center gap-1" id="I19:1947;517:28358">
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1947;476:11687">Senior Accountant</span>
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1947;476:11688">di</span>
                    <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1947;476:11689">Gojek</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center" id="I19:1946;517:28357:1758147455722">
                <div className="flex items-center gap-2" id="I19:1946;517:28358:1758147455701">
                  <div className="flex items-center gap-1" id="I19:1947;517:28359">
                    <div className="flex gap-1">
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1947;517:28360">3.5 (86)</span>
                </div>
                <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1947;476:11694">Rp 300K</span>
              </div>
            </div>

            {/* Course Card 3 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1948">
              <img src="/images/img_rectangle_22957_1.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1948;476:11678" />

              <div className="flex flex-col gap-1 md:gap-[2px]" id="19_1881_951_1039_344_186">
                <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1948;476:11680">
                  Social Media Marketing Pro
                </h3>
                <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1948;476:11681">
                  Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                </p>
              </div>

              <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1946;476:11682:1758147455749">
                <img src="/images/img_avatar_2.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1948;476:11683" />
                <div className="flex flex-col flex-1" id="I19:1948;476:11682">
                  <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1948;476:11685">Jenna Ortega</span>
                  <div className="flex items-center gap-1" id="I19:1948;517:28358">
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1948;476:11687">Senior Accountant</span>
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1948;476:11688">di</span>
                    <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1948;476:11689">Gojek</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center" id="I19:1946;517:28357:1758147455760">
                <div className="flex items-center gap-2" id="I19:1946;517:28358:1758147455739">
                  <div className="flex items-center gap-1" id="I19:1948;517:28359">
                    <div className="flex gap-1">
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1948;517:28360">3.5 (86)</span>
                </div>
                <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1948;476:11694">Rp 300K</span>
              </div>
            </div>

            {/* Course Card 4 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1950">
              <img src="/images/img_rectangle_22957_2.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1950;476:11678" />

              <div className="flex flex-col gap-1 md:gap-[2px]" id="19_1881_135_1497_344_186">
                <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1950;476:11680">
                  UI/UX Design Principles
                </h3>
                <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1950;476:11681">
                  Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                </p>
              </div>

              <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1946;476:11682:1758147455787">
                <img src="/images/img_avatar_3.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1950;476:11683" />
                <div className="flex flex-col flex-1" id="I19:1950;476:11682">
                  <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1950;476:11685">Jenna Ortega</span>
                  <div className="flex items-center gap-1" id="I19:1950;517:28358">
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1950;476:11687">Senior Accountant</span>
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1950;476:11688">di</span>
                    <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1950;476:11689">Gojek</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center" id="I19:1946;517:28357:1758147455797">
                <div className="flex items-center gap-2" id="I19:1946;517:28358:1758147455776">
                  <div className="flex items-center gap-1" id="I19:1950;517:28359">
                    <div className="flex gap-1">
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1950;517:28360">3.5 (86)</span>
                </div>
                <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1950;476:11694">Rp 300K</span>
              </div>
            </div>

            {/* Course Card 5 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1951">
              <img src="/images/img_rectangle_22957_3.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1951;476:11678" />

              <div className="flex flex-col gap-1 md:gap-[2px]" id="19_1881_543_1497_344_186">
                <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1951;476:11680">
                  Graphic Design dengan Figma
                </h3>
                <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1951;476:11681">
                  Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                </p>
              </div>

              <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1946;476:11682:1758147455824">
                <img src="/images/img_avatar_4.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1951;476:11683" />
                <div className="flex flex-col flex-1" id="I19:1951;476:11682">
                  <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1951;476:11685">Jenna Ortega</span>
                  <div className="flex items-center gap-1" id="I19:1951;517:28358">
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1951;476:11687">Senior Accountant</span>
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1951;476:11688">di</span>
                    <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1951;476:11689">Gojek</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center" id="I19:1946;517:28357:1758147455834">
                <div className="flex items-center gap-2" id="I19:1946;517:28358:1758147455813">
                  <div className="flex items-center gap-1" id="I19:1951;517:28359">
                    <div className="flex gap-1">
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1951;517:28360">3.5 (86)</span>
                </div>
                <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1951;476:11694">Rp 300K</span>
              </div>
            </div>

            {/* Course Card 6 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1952">
              <img src="/images/img_rectangle_22957_4.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1952;476:11678" />

              <div className="flex flex-col gap-1 md:gap-[2px]" id="19_1881_951_1497_344_186">
                <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1952;476:11680">
                  Motion Graphics & Animation
                </h3>
                <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1952;476:11681">
                  Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                </p>
              </div>

              <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1946;476:11682:1758147455860">
                <img src="/images/img_avatar_5.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1952;476:11683" />
                <div className="flex flex-col flex-1" id="I19:1952;476:11682">
                  <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1952;476:11685">Jenna Ortega</span>
                  <div className="flex items-center gap-1" id="I19:1952;517:28358">
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1952;476:11687">Senior Accountant</span>
                    <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1952;476:11688">di</span>
                    <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1952;476:11689">Gojek</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center" id="I19:1946;517:28357:1758147455871">
                <div className="flex items-center gap-2" id="I19:1946;517:28358:1758147455850">
                  <div className="flex items-center gap-1" id="I19:1952;517:28359">
                    <div className="flex gap-1">
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1952;517:28360">3.5 (86)</span>
                </div>
                <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1952;476:11694">Rp 300K</span>
              </div>
            </div>

            {/* Course Card 7 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1954">
              <img src="/images/img_rectangle_22957_5.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1954;476:11678" />

              <div className="flex flex-col gap-3 md:gap-[14px]" id="19_1881_135_1955_344_186">
                <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1954;476:11679">
                  <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1954;476:11680">
                    Public Speaking Mastery
                  </h3>
                  <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1954;476:11681">
                    Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                  </p>
                </div>

                <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1954;476:11682">
                  <img src="/images/img_avatar_6.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1954;476:11683" />
                  <div className="flex flex-col flex-1" id="19_1881_185_2048_294_42">
                    <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1954;476:11685">Jenna Ortega</span>
                    <div className="flex items-center gap-1" id="I19:1954;476:11686">
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1954;476:11687">Senior Accountant</span>
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1954;476:11688">di</span>
                      <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1954;476:11689">Gojek</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center" id="I19:1954;517:28357">
                  <div className="flex items-center gap-2" id="I19:1954;517:28358">
                    <div className="flex items-center gap-1" id="I19:1954;517:28359">
                      <div className="flex gap-1">
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      </div>
                    </div>
                    <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1954;517:28360">3.5 (86)</span>
                  </div>
                  <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1954;476:11694">Rp 300K</span>
                </div>
              </div>
            </div>

            {/* Course Card 8 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1955">
              <img src="/images/img_rectangle_22957_6.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1955;476:11678" />

              <div className="flex flex-col gap-3 md:gap-[14px]" id="19_1881_543_1955_344_186">
                <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1955;476:11679">
                  <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1955;476:11680">
                    Leadership & Team Management
                  </h3>
                  <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1955;476:11681">
                    Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                  </p>
                </div>

                <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1955;476:11682">
                  <img src="/images/img_avatar_7.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1955;476:11683" />
                  <div className="flex flex-col flex-1" id="19_1881_593_2048_294_42">
                    <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1955;476:11685">Jenna Ortega</span>
                    <div className="flex items-center gap-1" id="I19:1955;476:11686">
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11687">Senior Accountant</span>
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11688">di</span>
                      <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1955;476:11689">Gojek</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center" id="I19:1955;517:28357">
                  <div className="flex items-center gap-2" id="I19:1955;517:28358">
                    <div className="flex items-center gap-1" id="I19:1955;517:28359">
                      <div className="flex gap-1">
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      </div>
                    </div>
                    <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1955;517:28360">3.5 (86)</span>
                  </div>
                  <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1955;476:11694">Rp 300K</span>
                </div>
              </div>
            </div>

            {/* Course Card 9 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1955">
              <img src="/images/img_rectangle_22957_6.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1955;476:11678" />

              <div className="flex flex-col gap-3 md:gap-[14px]" id="19_1881_543_1955_344_186">
                <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1955;476:11679">
                  <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1955;476:11680">
                    Entrepreneurship Fundamentals
                  </h3>
                  <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1955;476:11681">
                    Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                  </p>
                </div>

                <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1955;476:11682">
                  <img src="/images/img_avatar_7.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1955;476:11683" />
                  <div className="flex flex-col flex-1" id="19_1881_593_2048_294_42">
                    <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1955;476:11685">Jenna Ortega</span>
                    <div className="flex items-center gap-1" id="I19:1955;476:11686">
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11687">Senior Accountant</span>
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11688">di</span>
                      <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1955;476:11689">Gojek</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center" id="I19:1955;517:28357">
                  <div className="flex items-center gap-2" id="I19:1955;517:28358">
                    <div className="flex items-center gap-1" id="I19:1955;517:28359">
                      <div className="flex gap-1">
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      </div>
                    </div>
                    <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1955;517:28360">3.5 (86)</span>
                  </div>
                  <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1955;476:11694">Rp 300K</span>
                </div>
              </div>
            </div>

            {/* Course Card 10 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1955">
              <img src="/images/img_rectangle_22957_6.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1955;476:11678" />

              <div className="flex flex-col gap-3 md:gap-[14px]" id="19_1881_543_1955_344_186">
                <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1955;476:11679">
                  <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1955;476:11680">
                    Digital Business Strategy
                  </h3>
                  <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1955;476:11681">
                    Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                  </p>
                </div>

                <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1955;476:11682">
                  <img src="/images/img_avatar_7.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1955;476:11683" />
                  <div className="flex flex-col flex-1" id="19_1881_593_2048_294_42">
                    <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1955;476:11685">Jenna Ortega</span>
                    <div className="flex items-center gap-1" id="I19:1955;476:11686">
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11687">Senior Accountant</span>
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11688">di</span>
                      <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1955;476:11689">Gojek</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center" id="I19:1955;517:28357">
                  <div className="flex items-center gap-2" id="I19:1955;517:28358">
                    <div className="flex items-center gap-1" id="I19:1955;517:28359">
                      <div className="flex gap-1">
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      </div>
                    </div>
                    <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1955;517:28360">3.5 (86)</span>
                  </div>
                  <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1955;476:11694">Rp 300K</span>
                </div>
              </div>
            </div>

            {/* Course Card 11 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1955">
              <img src="/images/img_rectangle_22957_6.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1955;476:11678" />

              <div className="flex flex-col gap-3 md:gap-[14px]" id="19_1881_543_1955_344_186">
                <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1955;476:11679">
                  <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1955;476:11680">
                    Financial Planning for Business
                  </h3>
                  <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1955;476:11681">
                    Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                  </p>
                </div>

                <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1955;476:11682">
                  <img src="/images/img_avatar_7.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1955;476:11683" />
                  <div className="flex flex-col flex-1" id="19_1881_593_2048_294_42">
                    <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1955;476:11685">Jenna Ortega</span>
                    <div className="flex items-center gap-1" id="I19:1955;476:11686">
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11687">Senior Accountant</span>
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1955;476:11688">di</span>
                      <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1955;476:11689">Gojek</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center" id="I19:1955;517:28357">
                  <div className="flex items-center gap-2" id="I19:1955;517:28358">
                    <div className="flex items-center gap-1" id="I19:1955;517:28359">
                      <div className="flex gap-1">
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      </div>
                    </div>
                    <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1955;517:28360">3.5 (86)</span>
                  </div>
                  <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1955;476:11694">Rp 300K</span>
                </div>
              </div>
            </div>

            {/* Course Card 12 */}
            <div className="bg-white border border-[#3a35411e] rounded-[10px] p-3 md:p-[12px] flex flex-col gap-3 hover:shadow-lg transition-shadow" id="19:1956">
              <img src="/images/img_rectangle_22957_7.png" alt="Big 4 Auditor Financial Analyst course" className="w-full h-[120px] sm:h-[150px] md:h-[192px] object-cover rounded-[10px]" id="I19:1956;476:11678" />

              <div className="flex flex-col gap-3 md:gap-[14px]" id="19_1881_951_1955_344_186">
                <div className="flex flex-col gap-1 md:gap-[2px]" id="I19:1956;476:11679">
                  <h3 className="text-base md:text-[18px] font-semibold leading-tight text-[#222325] font-arial" id="I19:1956;476:11680">
                    Time Management & Productivity
                  </h3>
                  <p className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:1956;476:11681">
                    Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
                  </p>
                </div>

                <div className="flex gap-2 md:gap-[10px] items-center" id="I19:1956;476:11682">
                  <img src="/images/img_avatar_2.png" alt="Jenna Ortega avatar" className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-[10px] object-cover" id="I19:1956;476:11683" />
                  <div className="flex flex-col flex-1" id="19_1881_1001_2048_294_42">
                    <span className="text-sm md:text-[16px] font-medium text-[#222325] font-arial" id="I19:1956;476:11685">Jenna Ortega</span>
                    <div className="flex items-center gap-1" id="I19:1956;476:11686">
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1956;476:11687">Senior Accountant</span>
                      <span className="text-xs md:text-[14px] font-normal text-[#333333ad] font-arial" id="I19:1956;476:11688">di</span>
                      <span className="text-xs md:text-[14px] font-bold text-[#333333ad] font-arial" id="I19:1956;476:11689">Gojek</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center" id="I19:1956;517:28357">
                  <div className="flex items-center gap-2" id="I19:1956;517:28358">
                    <div className="flex items-center gap-1" id="I19:1956;517:28359">
                      <div className="flex gap-1">
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_black_900.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                        <img src="/images/img_star_gray_800.svg" alt="star" className="w-[14px] h-[14px] md:w-[18px] md:h-[18px]" />
                      </div>
                    </div>
                    <span className="text-xs md:text-[14px] font-medium underline text-[#333333ad] font-arial" id="I19:1956;517:28360">3.5 (86)</span>
                  </div>
                  <span className="text-lg md:text-[24px] font-semibold text-[#3ecf4c] font-arial" id="I19:1956;476:11694">Rp 300K</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="w-full max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12 mb-16 md:mb-24" id="19_1881_114_2227_1198_372">
          <div className="relative w-full rounded-[20px] overflow-hidden shadow-[0_12px_48px_rgba(143,60,255,0.15)]" id="19:2649">
            {/* Solid gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#8f3cff] via-[#7a2be6] to-[#5b1db3]"></div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 flex flex-col items-center justify-center px-8 sm:px-12 md:px-16 py-12 sm:py-16 md:py-20 text-center gap-6 md:gap-8">
              <div className="flex flex-col items-center w-full max-w-xl" id="19:2651">
                <h2 className="text-[24px] sm:text-[30px] md:text-[36px] font-bold leading-tight text-white font-arial mb-4" id="19:2654">
                  Mau Belajar Lebih Banyak?
                </h2>
                <p className="text-sm md:text-base font-normal leading-relaxed text-white/85 font-arial" id="19:2655">
                  Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik hariesok.id
                </p>
              </div>

              <div className="w-full max-w-[480px] flex flex-col sm:flex-row gap-3 sm:gap-0 sm:bg-white sm:rounded-full sm:p-1.5 sm:shadow-lg" id="19_1881_450_2463_524_58">
                <input
                  type="email"
                  placeholder="Masukkan Emailmu"
                  className="flex-1 bg-white text-[#333] text-sm md:text-[15px] font-normal px-6 py-4 rounded-full sm:rounded-l-full sm:rounded-r-none border-0 focus:outline-none focus:ring-2 focus:ring-[#8f3cff]/30 font-arial sm:shadow-none shadow-lg"
                  id="19:2656"
                />
                <button
                  className="bg-gradient-to-r from-[#ffbd3a] to-[#f5a623] text-white font-bold text-sm md:text-[15px] px-8 py-4 rounded-full hover:shadow-lg hover:scale-[1.02] transition-all font-arial whitespace-nowrap"
                  id="19:2658"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1198px] mx-auto px-6 sm:px-8 lg:px-12 pb-10 pt-4" id="19_1881_114_2832_1198_306">
        <div className="flex flex-col gap-5 md:gap-[20px]">
          {/* Main Footer Content */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-0" id="19_1881_120_2832_1200_198">
            {/* Company Info */}
            <div className="flex flex-col gap-6 md:gap-[28px] w-full lg:w-[28%]" id="19_1881_120_2845_352_176">
              <div className="flex items-start w-auto" id="19_1881_125_2845_192_30">
                <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[24px] h-[22px] sm:w-[32px] sm:h-[28px] md:w-[40px] md:h-[36px]" />
                <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[100px] h-[24px] sm:w-[140px] sm:h-[33px] md:w-[170px] md:h-[40px] self-center" />
              </div>
              <div className="flex flex-col gap-2 md:gap-[10px]" id="I19:2725;344:3987">
                <h3 className="text-base md:text-[18px] font-bold leading-tight text-[#222325] font-arial" id="I19:2725;344:3988">
                  Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
                </h3>
                <address className="text-sm md:text-[16px] font-normal leading-relaxed text-[#222325] font-arial not-italic" id="I19:2725;344:3989">
                  Jl. Usman Effendi No. 50 Lowokwaru, Malang
                </address>
                <a href="tel:+62-877-7123-1234" className="text-sm md:text-[16px] font-normal leading-relaxed text-[#222325] font-arial" id="I19:2725;344:3990">
                  +62-877-7123-1234
                </a>
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-col sm:flex-row justify-between gap-8 sm:gap-4 w-full lg:w-[40%]" id="19_1881_838_2832_482_198">
              {/* Categories */}
              <div className="flex flex-col gap-3 md:gap-[14px] w-full sm:w-[40%]" id="19_1881_838_2832_196_198">
                <h4 className="text-sm md:text-[16px] font-bold leading-relaxed text-[#222325] font-arial" id="I19:2725;344:3993">Kategori</h4>
                <ul className="flex flex-col gap-2 md:gap-[12px]" id="19_1881_838_2869_148_162">
                  <li>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); setActiveCategory('all'); const el = document.getElementById('19:1917'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}
                      className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial"
                      id="I19:2725;344:3996"
                    >
                      Digital & Teknologi
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); setActiveCategory('Pemasaran'); const el = document.getElementById('19:1917'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}
                      className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial"
                      id="I19:2725;344:3995"
                    >
                      Pemasaran
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); setActiveCategory('Bisnis'); const el = document.getElementById('19:1917'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}
                      className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial"
                      id="I19:2725;344:3997"
                    >
                      Manajemen Bisnis
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); setActiveCategory('Pengembangan Diri'); const el = document.getElementById('19:1917'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}
                      className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial"
                      id="I19:2725;344:3998"
                    >
                      Pengembangan Diri
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); setActiveCategory('Desain'); const el = document.getElementById('19:1917'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}
                      className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial"
                      id="I19:2725;496:16238"
                    >
                      Desain
                    </a>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-3 md:gap-[14px] w-full sm:w-[40%]" id="19_1881_1035_2832_194_198">
                <h4 className="text-sm md:text-[16px] font-bold leading-relaxed text-[#222325] font-arial" id="I19:2725;344:4000">Perusahaan</h4>
                <ul className="flex flex-col gap-2 md:gap-[12px]" id="19_1881_1035_2869_146_162">
                  <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/perusahaan'); }} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;344:4003">Tentang Kami</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/perusahaan'); }} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;344:4002">FAQ</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/perusahaan'); }} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;344:4004">Kebijakan Privasi</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/perusahaan'); }} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;496:15989">Ketentuan Layanan</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/perusahaan'); }} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;496:15990">Bantuan</a></li>
                </ul>
              </div>

              {/* Community */}
              <div className="flex flex-col gap-3 md:gap-[14px] w-full sm:w-auto" id="19_1881_1230_2832_90_94">
                <h4 className="text-sm md:text-[16px] font-bold leading-relaxed text-[#222325] font-arial" id="I19:2725;496:15313">Komunitas</h4>
                <ul className="flex flex-col gap-2 md:gap-[12px]" id="19_1881_1230_2869_90_56">
                  <li><a href="#" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;496:15315">Tips Sukses</a></li>
                  <li><a href="#" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial" id="I19:2725;496:15316">Blog</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-end w-full" id="I19:2725;344:4005">
            <div className="w-full h-[1px] bg-[#3a35411e]" id="I19:2725;344:4006"></div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0" id="I19:2725;344:4007">
            <span className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial" id="I19:2725;344:4008">@2023 videobelajar.</span>
            <div className="flex gap-3 md:gap-[14px] items-center" id="I19:2725;344:4013">
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity" id="I19:2725;344:4014">
                <img src="/images/img_group_3592.svg" alt="LinkedIn" className="w-full h-full" />
              </a>
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity" id="I19:2725;344:4018">
                <img src="/images/img_group_3590.svg" alt="Facebook" className="w-full h-full" />
              </a>
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity" id="I19:2725;344:4021">
                <img src="/images/img_group_3589.svg" alt="Instagram" className="w-full h-full" />
              </a>
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity" id="I19:2725;344:4024">
                <img src="/images/img_group_3593.svg" alt="Twitter" className="w-full h-full" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Beranda;

