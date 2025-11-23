import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/registrasi.css";

const countries = [
  { code: "+62", flag: "🇮🇩", name: "Indonesia" },
  { code: "+1", flag: "🇺🇸", name: "United States" },
  { code: "+44", flag: "🇬🇧", name: "United Kingdom" },
  { code: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "+86", flag: "🇨🇳", name: "China" },
  // Add more countries as needed
];

export default function Registrasi() {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const dropdownRef = useRef(null);
  const [errors, setErrors] = useState({
    password: "",
    hp: "",
    email: "",
  });

  const togglePassword = (field) => {
    if (field === "password") {
      setPasswordVisible(!passwordVisible);
    } else {
      setConfirmPasswordVisible(!confirmPasswordVisible);
    }
  };

  const validatePasswordPolicy = (pw) => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    return regex.test(pw);
  };

  const validatePhoneNumber = (hp) => {
    return /^\d{12}$/.test(hp);
  };

  const validateGmail = (email) => {
    return /@gmail\.com$/.test(email);
  };

  const enforceMaxLength = (input) => {
    input.value = input.value.replace(/[^\d]/g, "").slice(0, 12);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const pw = formData.get("password");
    const confirmPw = formData.get("confirm-password");
    const hp = formData.get("hp");
    const email = formData.get("email");

    // Reset errors
    setErrors({ password: "", hp: "", email: "" });

    // Validate email
    if (!validateGmail(email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Email harus menggunakan domain @gmail.com.",
      }));
      return;
    }

    // Validate phone number
    if (!validatePhoneNumber(hp)) {
      setErrors((prev) => ({
        ...prev,
        hp: "Nomor HP harus 12 digit angka dan tidak boleh ada huruf/karakter lain.",
      }));
      return;
    }

    // Validate password
    if (!validatePasswordPolicy(pw)) {
      setErrors((prev) => ({
        ...prev,
        password: "Kata sandi minimal 8 karakter, 1 huruf besar, 1 angka, dan 1 simbol.",
      }));
      return;
    }

    // Check password confirmation
    if (pw !== confirmPw) {
      setErrors((prev) => ({
        ...prev,
        password: "Konfirmasi kata sandi tidak cocok.",
      }));
      return;
    }

    // If all validations pass, redirect to login
    navigate("/");
  };

  const handleGoogleRegister = () => {
    alert("Fitur SSO Google hanya simulasi. Integrasi Google OAuth diperlukan untuk produksi.");
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const selectCountry = (country) => {
    setSelectedCountry(country);
    setDropdownVisible(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-[#fdf3ff] font-arial">
      <header className="header">
          <div className="header-logo">
            <img src="/images/img_group_3.svg" alt="VideoBelajar icon" className="w-[24px] h-[22px] sm:w-[32px] sm:h-[28px] md:w-[40px] md:h-[36px]" />
            <img src="/images/img_logo.svg" alt="VideoBelajar logo" className="w-[100px] h-[24px] sm:w-[140px] sm:h-[33px] md:w-[170px] md:h-[40px] self-center" />
          </div>
      </header>
      <main className="main">
        <section className="form-section">
          <h1 className="form-title">Pendaftaran Akun</h1>
          <p className="form-desc">Yuk, daftarkan akunmu sekarang juga!</p>
          <form className="form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nama">Nama Lengkap</label>
              <input type="text" id="nama" name="nama" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">E-Mail</label>
              <input type="email" id="email" name="email" required />
            </div>
            {/* PHONE NUMBER FIELD */}
            <div className="form-group">
              <label htmlFor="hp">No. Hp</label>
              <div className="phone-input" ref={dropdownRef}>
                <button type="button" className="country-btn" onClick={toggleDropdown} aria-label="Pilih kode negara">
                  <span>{selectedCountry.flag}</span>
                  <span className="country-code">{selectedCountry.code}</span>
                </button>
                <span className="divider">|</span>
                <input
                  type="tel"
                  id="hp"
                  name="hp"
                  placeholder="81234567890"
                  required
                  maxLength="12"
                  onInput={(e) => enforceMaxLength(e.target)}
                  className="phone-number-input"
                />
                {dropdownVisible && (
                  <div className="country-dropdown">
                    {countries.map((country, index) => (
                      <div
                        key={index}
                        className="country-item"
                        onClick={() => selectCountry(country)}
                      >
                        <span>{country.flag}</span>
                        <span>{country.name}</span>
                        <span className="country-item-code">({country.code})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="form-group" style={{ position: "relative" }}>
              <label htmlFor="password">Kata Sandi</label>
              <input type={passwordVisible ? "text" : "password"} id="password" name="password" required />
              <span
                className="toggle-password"
                onClick={() => togglePassword("password")}
                style={{ position: "absolute", right: "10px", top: "32px", cursor: "pointer" }}
              >
                {passwordVisible ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#888"
                  >
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-6.06M9.53 9.53A3 3 0 0 1 12 15a3 3 0 0 1-2.47-5.47" />
                    <path d="M1 1l22 22" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#888"
                  >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </span>
            </div>
            <div className="form-group" style={{ position: "relative" }}>
              <label htmlFor="confirm-password">Konfirmasi Kata Sandi</label>
              <input
                type={confirmPasswordVisible ? "text" : "password"}
                id="confirm-password"
                name="confirm-password"
                required
              />
              <span
                className="toggle-password"
                onClick={() => togglePassword("confirm-password")}
                style={{ position: "absolute", right: "10px", top: "32px", cursor: "pointer" }}
              >
                {confirmPasswordVisible ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#888"
                  >
                    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-6.06M9.53 9.53A3 3 0 0 1 12 15a3 3 0 0 1-2.47-5.47" />
                    <path d="M1 1l22 22" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#888"
                  >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </span>
            </div>
            {errors.password && <div className="error-message" style={{ color: "#f64920", fontSize: "11px", marginTop: "2px" }}>{errors.password}</div>}
            {errors.hp && <div className="error-message" style={{ color: "#f64920", fontSize: "11px", marginTop: "2px" }}>{errors.hp}</div>}
            {errors.email && <div className="error-message" style={{ color: "#f64920", fontSize: "11px", marginTop: "2px" }}>{errors.email}</div>}
            <button type="submit" className="btn-primary" style={{ backgroundColor: '#8f3cff', color: '#fff' }}>
              Daftar
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
              Masuk
            </button>
            <button type="button" className="btn-google" onClick={handleGoogleRegister}>
              <img src="/images/img_logosgoogleicon.svg" alt="Google" style={{ width: "18px", height: "18px", verticalAlign: "middle", marginRight: "6px" }} />
              Daftar dengan Google
            </button>
            <p className="login-link">
              Sudah punya akun? <a href="#" onClick={() => navigate("/")}>Masuk di sini</a>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
}
