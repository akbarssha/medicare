import React, { useEffect, useRef } from "react";

export default function Homett() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <ParticleLogo
        logoSrc="/logo2.png"
        primaryColor="#ff4fd8"
        secondaryColor="#a855f7"
      />
    </div>
  );
}

function ParticleLogo({ logoSrc, primaryColor, secondaryColor }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 420;
    canvas.width = size;
    canvas.height = size;

    const img = new Image();
    img.src = logoSrc;

    img.onload = () => {
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;

      const offCtx = off.getContext("2d");
      if (!offCtx) return;

      const logoSize = 220;
      const logoX = (size - logoSize) / 2;
      const logoY = (size - logoSize) / 2;

      offCtx.drawImage(img, logoX, logoY, logoSize, logoSize);

      const data = offCtx.getImageData(0, 0, size, size).data;
      const particles = [];

      for (let y = 0; y < size; y += 3) {
        for (let x = 0; x < size; x += 3) {
          const i = (y * size + x) * 4;

          if (data[i + 3] > 20) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 150 + Math.random() * 120;

            particles.push({
              x: size / 2 + Math.cos(angle) * radius,
              y: size / 2 + Math.sin(angle) * radius,
              tx: x,
              ty: y,
              color:
                Math.random() > 0.5
                  ? primaryColor
                  : secondaryColor,
            });
          }
        }
      }

      let frame = 0;
      const totalFrames = 120;
      const pngFadeFrames = 30;

      const animate = () => {
        ctx.clearRect(0, 0, size, size);

        const progress = Math.min(frame / totalFrames, 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        particles.forEach((p) => {
          const x = p.x + (p.tx - p.x) * ease;
          const y = p.y + (p.ty - p.y) * ease;

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });

        // Fade real PNG over particles
        if (frame > totalFrames - pngFadeFrames) {
          const fade =
            (frame - (totalFrames - pngFadeFrames)) /
            pngFadeFrames;

          ctx.globalAlpha = fade;
          ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
          ctx.globalAlpha = 1;
        }

        frame++;

        if (frame <= totalFrames) {
          requestAnimationFrame(animate);
        } else {
          // Final exact PNG
          ctx.clearRect(0, 0, size, size);
          ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
        }
      };

      animate();
    };
  }, [logoSrc, primaryColor, secondaryColor]);

  return <canvas ref={canvasRef} className="block" />;
}