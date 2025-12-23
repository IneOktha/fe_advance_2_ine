import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPages from "./pages/LoginPages";
import RegistrasiPages from "./pages/RegistrasiPages";
import BerandaPages from "./pages/beranda";
import PerusahaanPages from "./pages/Perusahaan";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPages />} />
        <Route path="/register" element={<RegistrasiPages />} />
        <Route path="/beranda" element={<BerandaPages />} />
        <Route path="/perusahaan" element={<PerusahaanPages />} />
        <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
