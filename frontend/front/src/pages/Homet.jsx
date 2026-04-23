import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function OfficeRoomsScrollAnimation() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rooms = [
    {
      name: "Reception",
      desc: "A bright welcome space with lounge seating and warm lighting.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Conference Room",
      desc: "Glass walls, a long table, and immersive display systems.",
      image:
        "https://images.unsplash.com/photo-1497366412874-3415097a27e7?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Creative Workspace",
      desc: "Open desks and collaborative whiteboards with natural daylight.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Executive Cabin",
      desc: "Premium wood finishes with skyline views.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden">
        {rooms.map((room, index) => {
          const start = index / rooms.length;
          const end = (index + 1) / rooms.length;

          const opacity = useTransform(scrollYProgress, [start, start + 0.08, end - 0.08, end], [0, 1, 1, 0]);
          const scale = useTransform(scrollYProgress, [start, end], [1.15, 1]);
          const y = useTransform(scrollYProgress, [start, end], [80, -80]);

          return (
            <motion.div
              key={room.name}
              style={{ opacity, scale }}
              className="absolute inset-0"
            >
              <motion.img
                src={room.image}
                alt={room.name}
                style={{ y }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40" />

              <motion.div
                style={{ y }}
                className="relative z-10 flex h-full items-center px-8 md:px-20"
              >
                <div className="max-w-2xl rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
                  <p className="mb-3 text-sm uppercase tracking-[0.3em] text-neutral-300">
                    Office Tour
                  </p>
                  <h2 className="mb-4 text-5xl font-bold text-white md:text-7xl">
                    {room.name}
                  </h2>
                  <p className="text-lg leading-8 text-neutral-200">{room.desc}</p>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
