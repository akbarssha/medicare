import { useRef } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import hospitalTeam from "../assets/hospitalTeam.jpg";
import Footer from "../components/Footer";
import Servicestwo from "./Servicestwo";
import Contacttwo from "./Contacttwo";

export default function Home() {
  const servicesRef = useRef(null);

  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="w-full bg-white overflow-hidden">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-8 px-8 py-12 md:grid-cols-2 md:px-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Trusted Healthcare
            </p>

            <h2 className="text-5xl font-bold leading-tight text-slate-900">
              Get Quick <span className="text-emerald-500">Medical</span>
              <br />
              Services
            </h2>

            <p className="mt-6 max-w-md text-slate-500 leading-7">
              Book appointments with top doctors, access quick consultations,
              and manage your healthcare journey with a clean and modern
              hospital platform.
            </p>

            <button
              onClick={scrollToServices}
              className="mt-8 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-lg"
            >
              Get Services
            </button>
          </motion.div>

          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute h-72 w-72 rotate-45 rounded-[4rem] bg-slate-100" />

            <img
              src={hospitalTeam}
              alt="Hospital Team"
              className="relative z-10 h-[420px] w-[520px] rounded-[2rem] object-cover shadow-xl"
            />

            <div className="absolute -left-6 top-10 h-4 w-4 rounded-full border-2 border-emerald-400" />
            <div className="absolute bottom-10 left-10 h-2 w-20 rounded-full bg-emerald-300" />
          </motion.div>
        </section>
      </div>

      {/* Services section */}
      <motion.div
        ref={servicesRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Servicestwo />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Contacttwo />
      </motion.div>

      <Footer />
    </div>
  );
}