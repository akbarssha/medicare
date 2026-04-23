import { Link,useNavigate  } from "react-router-dom";
import "./Navbar.css"
export default function Navbar() {
    const navigate = useNavigate();
  return (
    <div className="sticky top-0 z-50 bg-white/60 backdrop-blur-md">
      <nav className="flex items-center justify-between px-8 py-6 md:px-16">
        <h1 className="font-heading text-2xl font-bold text-slate-800">MediCare</h1>
          
        <div className="hidden md:flex items-center gap-6 rounded-full bg-slate-100 px-6 py-2 text-sm text-slate-600">
          <Link to="/h" className="hover:text-emerald-500 transition">
            Home
          </Link>

          <Link to="/user#doctors-section" className="hover:text-emerald-500 transition">
            Doctors & Appointments
          </Link>


          <Link to="/contact" className="hover:text-emerald-500 transition">
            Contact
          </Link>
        </div>

         <button
          onClick={() => navigate("/user")}
          className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-600 transition"
        >
          Book Appointment
        </button>
      </nav>
    </div>
  );
}