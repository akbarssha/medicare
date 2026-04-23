import { useEffect, useState } from "react";
import API from "../services/api";
import DoctorCard from "../components/DoctorCard";
import AppointmentCard from "../components/AppointmentCard";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

export default function UserDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const res = await API.get(`/appointments/user/${user.id}`);
      setAppointments(res.data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  const bookAppointment = async (doctorId, date, time) => {
    try {
      await API.post("/appointments", {
        doctorId,
        date,
        time,
      });

      await fetchAppointments();
      alert("Appointment booked successfully");
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking failed");
    }
  };

  const cancelAppointment = async (id) => {
    try {
      await API.delete(`/appointments/${id}`);
      await fetchAppointments();
    } catch (error) {
      console.error("Cancel failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="w-full bg-white overflow-hidden px-8 py-12 md:px-16">
        {/* Header */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
            Trusted Healthcare
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
            Find Top <span className="text-emerald-500">Doctors</span>
            <br />
            & Manage Appointments
          </h2>

          <p className="mt-6 max-w-2xl text-slate-500 leading-7">
            Browse available specialists, book consultations instantly, and
            manage all your upcoming appointments in one clean dashboard.
          </p>
        </motion.section>

        {/* Doctors Section */}
        <motion.section
          id="doctors-section"
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl text-center font-bold text-slate-900 mb-6">
            Available Doctors
          </h3>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <motion.div
                key={doctor._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <DoctorCard doctor={doctor} onBook={bookAppointment} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Appointments Section */}
        <motion.section
          id="my-appointments"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-6">
            My Appointments
          </h3>

          <div className="grid gap-4">
            {appointments.map((appointment) => (
              <motion.div
                key={appointment._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <AppointmentCard
                  appointment={appointment}
                  onCancel={cancelAppointment}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
            <Footer/>
      
    </div>
  );
}