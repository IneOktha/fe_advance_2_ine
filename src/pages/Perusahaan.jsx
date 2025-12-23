import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/beranda.css';

const Perusahaan = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      const handler = () => navigate('/');
      logoutBtn.addEventListener('click', handler);
      return () => logoutBtn.removeEventListener('click', handler);
    }
  }, [navigate]);

  return (
    <div className="bg-[#fdf3ff] font-arial">
      <header className="w-full max-w-[1198px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-6">
          <div className="flex justify-center items-start w-auto">
            <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[24px] h-[22px] sm:w-[32px] sm:h-[28px] md:w-[40px] md:h-[36px]" />
            <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[100px] h-[24px] sm:w-[140px] sm:h-[33px] md:w-[170px] md:h-[40px] self-center" />
          </div>
          <div className="flex items-center">
            <button className="btn-logout" id="logout-btn">Logout</button>
            <a href="#" className="w-[32px] h-[32px] md:w-[44px] md:h-[44px] rounded-[10px] overflow-hidden ml-2">
              <img src="/images/img_avatar.png" alt="User avatar" className="w-full h-full object-cover" />
            </a>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1198px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <section className="mb-10 md:mb-16">
          <h1 className="text-2xl md:text-[28px] font-bold text-[#222325]">Perusahaan</h1>
          <p className="text-sm md:text-[16px] text-[#333333ad] mt-2">Informasi tentang VideoBelajar: Tentang Kami, FAQ, Kebijakan Privasi, Ketentuan Layanan, dan Bantuan.</p>
        </section>

        <section id="tentang-kami" className="grid grid-cols-1 gap-6 md:gap-8 items-start mb-12">
          <div className="bg-white rounded-[10px] shadow-[0_4px_24px_#3a35411e] p-5 md:p-6">
            <h2 className="text-lg md:text-[20px] font-bold text-[#222325] mb-3">Tentang Kami</h2>
            <p className="text-sm md:text-[16px] text-[#333333ad] leading-relaxed">
              VideoBelajar adalah platform pembelajaran video berbasis web yang memberi pengguna akses ke beragam kursus dan tutorial berbasis video. Dengan VideoBelajar, pengguna dapat belajar dengan kecepatan dan jadwal mereka sendiri. VideoBelajar menawarkan cara yang fleksibel dan nyaman untuk memperoleh keterampilan dan pengetahuan baru, sehingga memudahkan pengguna menyesuaikan pembelajaran ke dalam kehidupan mereka yang sibuk. VideoBelajar menawarkan berbagai kursus dan tutorial, mencakup topik seperti bisnis, teknologi, kesehatan dan kesejahteraan, pembelajaran bahasa, dan banyak lagi.
            </p>
          </div>
        </section>

        <section id="faq" className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12">
          <div className="bg-white rounded-[10px] shadow-[0_4px_24px_#3a35411e] p-5 md:p-6">
            <h2 className="text-lg md:text-[20px] font-bold text-[#222325] mb-3">FAQ</h2>
            <div className="space-y-3">
              <details className="group bg-[#f9f9fb] rounded-[8px] p-3">
                <summary className="cursor-pointer text-sm md:text-[16px] font-medium text-[#222325]">Bagaimana cara mendaftar?</summary>
                <p className="mt-2 text-sm md:text-[14px] text-[#333333ad]">Klik menu Registrasi, isi data, lalu konfirmasi email.</p>
              </details>
              <details className="group bg-[#f9f9fb] rounded-[8px] p-3">
                <summary className="cursor-pointer text-sm md:text-[16px] font-medium text-[#222325]">Apakah ada kursus gratis?</summary>
                <p className="mt-2 text-sm md:text-[14px] text-[#333333ad]">Ada beberapa kursus pengantar yang bisa diakses gratis.</p>
              </details>
              <details className="group bg-[#f9f9fb] rounded-[8px] p-3">
                <summary className="cursor-pointer text-sm md:text-[16px] font-medium text-[#222325]">Bagaimana cara mendapatkan sertifikat?</summary>
                <p className="mt-2 text-sm md:text-[14px] text-[#333333ad]">Selesaikan kursus dan kuis akhir, sertifikat akan tersedia.</p>
              </details>
            </div>
          </div>
          <div className="bg-white rounded-[10px] shadow-[0_4px_24px_#3a35411e] p-5 md:p-6">
            <h2 className="text-lg md:text-[20px] font-bold text-[#222325] mb-3">Bantuan</h2>
            <p className="text-sm md:text-[16px] text-[#333333ad]">Butuh bantuan? Tim kami siap membantu.</p>
            <div className="mt-4 flex gap-3">
              <a href="mailto:help@videobelajar.com" className="px-4 py-2 rounded-[8px] bg-[#8f3cff] text-white text-sm md:text-[16px] font-bold">Email Support</a>
              <a href="#" className="px-4 py-2 rounded-[8px] bg-[#f4f5fa] text-[#5b189a] border border-[#8f3cff] text-sm md:text-[16px] font-bold">Panduan</a>
            </div>
          </div>
        </section>

        <section id="kebijakan-privasi" className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12">
          <div className="bg-white rounded-[10px] shadow-[0_4px_24px_#3a35411e] p-5 md:p-6">
            <h2 className="text-lg md:text-[20px] font-bold text-[#222325] mb-3">Kebijakan Privasi</h2>
            <ul className="list-disc pl-5 text-sm md:text-[16px] text-[#333333ad] space-y-2">
              <li>Data Anda aman dan digunakan sesuai peruntukan layanan.</li>
              <li>Kami tidak membagikan data pribadi tanpa persetujuan.</li>
              <li>Anda dapat meminta penghapusan data kapan pun.</li>
            </ul>
          </div>
          <div id="ketentuan-layanan" className="bg-white rounded-[10px] shadow-[0_4px_24px_#3a35411e] p-5 md:p-6">
            <h2 className="text-lg md:text-[20px] font-bold text-[#222325] mb-3">Ketentuan Layanan</h2>
            <p className="text-sm md:text-[16px] text-[#333333ad] leading-relaxed">Harap gunakan layanan secara wajar, patuhi etika komunitas, dan hormati hak cipta konten.</p>
            <div className="mt-4 flex gap-2">
              <span className="px-3 py-1 rounded-[6px] bg-[#ffbd3a] text-white text-xs md:text-[12px] font-bold">Etika</span>
              <span className="px-3 py-1 rounded-[6px] bg-[#8f3cff] text-white text-xs md:text-[12px] font-bold">Hak Cipta</span>
              <span className="px-3 py-1 rounded-[6px] bg-[#f64920] text-white text-xs md:text-[12px] font-bold">Kepatuhan</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full max-w-[1198px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col gap-5 md:gap-[20px]">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-0">
            <div className="flex flex-col gap-6 md:gap-[28px] w-full lg:w-[28%]">
              <div className="flex items-start w-auto">
                <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[24px] h-[22px] sm:w-[32px] sm:h-[28px] md:w-[40px] md:h-[36px]" />
                <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[100px] h-[24px] sm:w-[140px] sm:h-[33px] md:w-[170px] md:h-[40px] self-center" />
              </div>
              <div className="flex flex-col gap-2 md:gap-[10px]">
                <h3 className="text-base md:text-[18px] font-bold leading-tight text-[#222325] font-arial">Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!</h3>
                <address className="text-sm md:text-[16px] font-normal leading-relaxed text-[#222325] font-arial not-italic">Jl. Usman Effendi No. 50 Lowokwaru, Malang</address>
                <a href="tel:+62-877-7123-1234" className="text-sm md:text-[16px] font-normal leading-relaxed text-[#222325] font-arial">+62-877-7123-1234</a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-8 sm:gap-4 w-full lg:w+[40%]">
              <div className="flex flex-col gap-3 md:gap-[14px] w-full sm:w-[40%]">
                <h4 className="text-sm md:text-[16px] font-bold leading-relaxed text-[#222325] font-arial">Kategori</h4>
                <ul className="flex flex-col gap-2 md:gap-[12px]">
                  <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/beranda?category=Digital%20%26%20Teknologi');}} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Digital & Teknologi</a></li>
                  <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/beranda?category=Pemasaran');}} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Pemasaran</a></li>
                  <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/beranda?category=Bisnis');}} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Manajemen Bisnis</a></li>
                  <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/beranda?category=Pengembangan%20Diri');}} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Pengembangan Diri</a></li>
                  <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/beranda?category=Desain');}} className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Desain</a></li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 md:gap-[14px] w-full sm:w-[40%]">
                <h4 className="text-sm md:text-[16px] font-bold leading-relaxed text-[#222325] font-arial">Perusahaan</h4>
                <ul className="flex flex-col gap-2 md:gap-[12px]">
                  <li><a href="#tentang-kami" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Tentang Kami</a></li>
                  <li><a href="#faq" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">FAQ</a></li>
                  <li><a href="#kebijakan-privasi" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Kebijakan Privasi</a></li>
                  <li><a href="#ketentuan-layanan" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Ketentuan Layanan</a></li>
                  <li><a href="#faq" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Bantuan</a></li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 md:gap-[14px] w-full sm:w-auto">
                <h4 className="text-sm md:text-[16px] font-bold leading-relaxed text-[#222325] font-arial">Komunitas</h4>
                <ul className="flex flex-col gap-2 md:gap-[12px]">
                  <li><a href="#" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Tips Sukses</a></li>
                  <li><a href="#" className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] hover:text-[#222325] transition-colors font-arial">Blog</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-end w-full"><div className="w-full h-[1px] bg-[#3a35411e]"></div></div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
            <span className="text-sm md:text-[16px] font-medium leading-relaxed text-[#333333ad] font-arial">@2023 videobelajar.</span>
            <div className="flex gap-3 md:gap-[14px] items-center">
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity"><img src="/images/img_group_3592.svg" alt="LinkedIn" className="w-full h-full" /></a>
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity"><img src="/images/img_group_3590.svg" alt="Facebook" className="w-full h-full" /></a>
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity"><img src="/images/img_group_3589.svg" alt="Instagram" className="w-full h-full" /></a>
              <a href="#" className="w-[26px] h-[26px] md:w-[34px] md:h-[34px] hover:opacity-80 transition-opacity"><img src="/images/img_group_3593.svg" alt="Twitter" className="w-full h-full" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Perusahaan;