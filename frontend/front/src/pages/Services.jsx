import Navbar from "../components/Navbar";
import { Stethoscope, HeartPulse, Ambulance, Microscope, ShieldPlus, Bed } from "lucide-react";

const services = [
  {
    title: "General Consultation",
    description: "Connect with experienced doctors for routine health checkups and quick consultations.",
    icon: Stethoscope,
  },
  {
    title: "Emergency Care",
    description: "24/7 emergency support with fast response medical teams and ambulance services.",
    icon: Ambulance,
  },
  {
    title: "Heart Care",
    description: "Advanced cardiology services with ECG, diagnosis, and specialist treatment.",
    icon: HeartPulse,
  },
  {
    title: "Lab Testing",
    description: "Fast and accurate pathology and diagnostic testing with digital reports.",
    icon: Microscope,
  },
  {
    title: "Health Insurance",
    description: "Easy insurance claim support and cashless hospitalization assistance.",
    icon: ShieldPlus,
  },
  {
    title: "Inpatient Rooms",
    description: "Comfortable rooms with 24/7 nurse care and modern patient facilities.",
    icon: Bed,
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
<Navbar/>
      <section className="px-8 py-14 md:px-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
            Our Services
          </p>

          <h1 className="text-5xl font-bold leading-tight text-slate-900">
            Premium <span className="text-emerald-500">Hospital</span>
            <br /> Services For Every Patient
          </h1>

          <p className="mt-6 max-w-2xl leading-7 text-slate-500">
            Explore world-class healthcare services designed to provide fast,
            safe, and trusted medical support for you and your family.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-emerald-100 p-4 text-emerald-600">
                  <Icon size={28} />
                </div>

                <h2 className="text-2xl font-semibold text-slate-800">
                  {service.title}
                </h2>

                <p className="mt-3 leading-7 text-slate-500">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
