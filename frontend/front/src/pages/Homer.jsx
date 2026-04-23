import { useEffect, useMemo, useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export default function Homer() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  const frames = useMemo(
    () =>
      Array.from({ length: 52 }, (_, i) =>
        `/office-frames/frame-${String(i + 1).padStart(4, "0")}.jpg`
      ),
    []
  );

  const labels = [
    { progress: 0.02, text: "Reception" },
    { progress: 0.35, text: "Meeting Space" },
    { progress: 0.62, text: "Open Workspace" },
    { progress: 0.86, text: "Manager Cabin" },
  ];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const activeLabelOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    [0, 1, 1, 0]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const imageCache = [];

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();

    const drawFrame = (index, progress = 0) => {
      const img = imageCache[index];
      if (!img || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const baseScale =
        Math.min(canvas.width / img.width, canvas.height / img.height) * 0.85;

      const travelZoom = 0.92 + progress * 0.14;
      const width = img.width * baseScale * travelZoom;
      const height = img.height * baseScale * travelZoom;

      const swayX = Math.sin(progress * Math.PI * 6) * 18;

      const x = (canvas.width - width) / 2 + swayX;
      const y = (canvas.height - height) / 2;

      ctx.drawImage(img, x, y, width, height);
    };

    frames.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (index === 0) drawFrame(0, 0);
      };
      img.onerror = () => {
        console.error("Failed loading frame:", src);
      };
      imageCache[index] = img;
    });

    const unsubscribe = scrollYProgress.on("change", (progress) => {
      const frameIndex = Math.min(
        frames.length - 1,
        Math.floor(progress * (frames.length - 1))
      );

      drawFrame(frameIndex, progress);
    });

    const onResize = () => {
      setCanvasSize();
    };

    window.addEventListener("resize", onResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", onResize);
    };
  }, [frames, scrollYProgress]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[500vh] bg-black"
      style={{ position: "relative" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        <motion.div
          style={{ opacity: activeLabelOpacity }}
          className="pointer-events-none absolute inset-0 z-10"
        >
          {labels.map((label) => (
            <ScrollLabel
              key={label.text}
              progress={scrollYProgress}
              trigger={label.progress}
              text={label.text}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ScrollLabel({ progress, trigger, text }) {
  const start = Math.max(0, trigger - 0.08);
  const end = Math.min(1, trigger + 0.12);

  const opacity = useTransform(progress, [start, trigger, end], [0, 1, 0]);
  const x = useTransform(progress, [start, trigger, end], [60, 0, -60]);

  return (
    <motion.h2
      style={{ opacity, x }}
      className="absolute bottom-20 left-10 text-4xl font-bold text-white md:text-6xl"
    >
      {text}
    </motion.h2>
  );
}
