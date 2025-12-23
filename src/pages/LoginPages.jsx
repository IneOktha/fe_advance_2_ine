import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const togglePassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  const validateGmail = (email) => {
    return /@gmail\.com$/.test(email);
  };

  const validatePasswordPolicy = (pw) => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    return regex.test(pw);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");

    // Reset errors
    setErrors({ email: "", password: "" });

    // Validate email
    if (!validateGmail(email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Email harus menggunakan domain @gmail.com.",
      }));
      return;
    }

    // Validate password
    if (!validatePasswordPolicy(password)) {
      setErrors((prev) => ({
        ...prev,
        password: "Kata sandi minimal 8 karakter, 1 huruf besar, 1 angka, dan 1 simbol.",
      }));
      return;
    }

    // Store login state and redirect to beranda
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);
    navigate("/beranda");
  };

  const handleGoogleLogin = () => {
    alert("Fitur SSO Google hanya simulasi. Integrasi Google OAuth diperlukan untuk produksi.");
  };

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
          <h1 className="form-title">Masuk ke Akun</h1>
          <p className="form-desc">Selamat datang kembali!</p>
          <form className="form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">E-Mail</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group" style={{ position: "relative" }}>
              <label htmlFor="password">Kata Sandi</label>
              <input type={passwordVisible ? "text" : "password"} id="password" name="password" required />
              <span
                className="toggle-password"
                onClick={togglePassword}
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
            {errors.password && <div className="error-message" style={{ color: "#f64920", fontSize: "11px", marginTop: "2px" }}>{errors.password}</div>}
            {errors.email && <div className="error-message" style={{ color: "#f64920", fontSize: "11px", marginTop: "2px" }}>{errors.email}</div>}
            <button type="submit" className="btn-primary" style={{ backgroundColor: '#8f3cff', color: '#fff' }}>
              Masuk
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate("/register")}>
              Daftar
            </button>
            <button type="button" className="btn-google" onClick={handleGoogleLogin}>
              <img src="/images/img_logosgoogleicon.svg" alt="Google" style={{ width: "18px", height: "18px", verticalAlign: "middle", marginRight: "6px" }} />
              Masuk dengan Google
            </button>
            <p className="login-link">
              Belum punya akun? <a href="#" onClick={() => navigate("/register")}>Daftar di sini</a>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
}
