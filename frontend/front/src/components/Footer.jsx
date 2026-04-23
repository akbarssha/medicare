import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaRss,
  FaGooglePlusG,
  FaEllipsisH,
} from "react-icons/fa";

export default function Footer() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(
        window.localStorage.getItem("user") || "null"
      );
      setRole(storedUser?.role || "");
    } catch (error) {
      console.error("Storage blocked:", error);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <footer className="bg-white/60 backdrop-blur-md text-slate-800 py-12">
        {/* Top row */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-slate-800">
              MediCare
            </h1>
            <p className="text-sm text-slate-600">TRUSTED HEALTHCARE</p>
          </div>

          {/* Logout button */}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Bottom row */}
        <div className="mt-12 border-t border-slate-200/50 pt-6 flex flex-col md:flex-row items-center justify-between px-6 md:px-16">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <Link to="#"><FaFacebookF /></Link>
            <Link to="#"><FaTwitter /></Link>
            <Link to="#"><FaRss /></Link>
            <Link to="#"><FaGooglePlusG /></Link>
            <Link to="#"><FaEllipsisH /></Link>
          </div>

          <p className="text-sm text-slate-500">
            ©Copyright. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-[90%] max-w-md rounded-3xl bg-white p-8 shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-slate-800">
                Confirm Logout
              </h2>

              <p className="mt-3 text-slate-500">
                Are you sure you want to logout from your account?
              </p>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={handleLogout}
                  className="flex-1 rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600 transition"
                >
                  Yes
                </button>

                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 rounded-xl bg-slate-200 py-3 font-semibold text-slate-700 hover:bg-slate-300 transition"
                >
                  No
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}