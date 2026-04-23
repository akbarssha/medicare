import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <motion.section
        className="px-8 py-14 md:px-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
            Get in Touch
          </p>

          <h1 className="text-5xl font-bold leading-tight text-slate-900">
            Contact <span className="text-emerald-500">MediCare</span>
          </h1>

          <p className="mt-6 max-w-2xl leading-7 text-slate-500 mx-auto">
            Reach out for appointments, inquiries, or any hospital-related support.
            We are here to help you 24/7.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            className="space-y-6 rounded-2xl border border-slate-100 bg-white p-8 shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-semibold text-slate-900">Contact Information</h2>
            <p className="text-slate-600 leading-7">
              <span className="font-semibold text-slate-800">Address:</span> 123 Health St, Wellness City
            </p>
            <p className="text-slate-600 leading-7">
              <span className="font-semibold text-slate-800">Phone:</span> +91 98765 43210
            </p>
            <p className="text-slate-600 leading-7">
              <span className="font-semibold text-slate-800">Email:</span> contact@medicare.com
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="rounded-2xl border border-slate-100 bg-white p-8 shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-6 text-2xl font-semibold text-slate-900">Send a Message</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              ></textarea>

              <button className="w-full rounded-xl bg-emerald-500 py-4 font-semibold text-white shadow-md transition hover:bg-emerald-600 hover:shadow-lg">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </motion.section>
                  <Footer/>
      
    </div>
  );
}