
export default function Foresttt() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <section className="relative h-screen grid grid-cols-1 md:grid-cols-2">
        {/* Left frosted content panel */}
        <div
          className="relative flex flex-col justify-between p-8 md:p-14 backdrop-blur-md bg-white/10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(20,40,20,0.45), rgba(20,40,20,0.45)), url('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div>
            <h2 className="text-3xl font-bold tracking-wide leading-none">
              AFRICAN <span className="text-green-400">JOURNEY</span>
            </h2>
            <p className="text-xs tracking-[0.3em] mt-2 text-white/80">
              YOU CAN LIVE YOUR LIFE
            </p>
          </div>

          <div className="max-w-xl">
            <p className="uppercase text-sm tracking-[0.3em] text-white/80 mb-4">
              Amazing Trips
            </p>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] uppercase">
              African <br /> Forest
            </h1>
            <p className="mt-6 text-sm md:text-base text-white/75 max-w-md italic">
              There is a moment in the life of any aspiring adventurer that it is
              time to step into the wild and experience nature.
            </p>
            <button className="mt-8 text-sm uppercase tracking-[0.3em] border-b border-white pb-1 hover:text-green-400 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right image section */}
        <div
          className="relative"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/20" />

          {/* Navbar */}
          <nav className="absolute top-8 right-10 flex gap-8 text-xs uppercase tracking-[0.25em] text-white/90">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Programs</a>
            <a href="#">FAQ</a>
          </nav>

          {/* Side controls */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
            <div className="w-1 h-16 bg-white/30 rounded-full relative">
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white" />
            </div>
            <button className="w-20 h-20 rounded-3xl bg-white/70 backdrop-blur-md text-black text-3xl hover:scale-105 transition">
              ↗
            </button>
            <button className="w-20 h-20 rounded-3xl bg-white/70 backdrop-blur-md text-black text-3xl hover:scale-105 transition">
              ⟳
            </button>
          </div>

         <div className="absolute inset-0 pointer-events-none overflow-hidden">
  {/* Dots */}
  <div className="absolute top-20 left-16 w-3 h-3 bg-pink-400 rounded-full opacity-70 animate-float1"></div>
  <div className="absolute top-40 right-24 w-4 h-4 bg-cyan-400 rounded-full opacity-60 animate-float2"></div>
  <div className="absolute bottom-32 left-24 w-2 h-2 bg-yellow-400 rounded-full opacity-80 animate-float3"></div>
  <div className="absolute bottom-20 right-40 w-5 h-5 bg-purple-400 rounded-full opacity-60 animate-float4"></div>
  <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-green-400 rounded-full opacity-70 animate-float5"></div>
  <div className="absolute top-28 left-1/3 w-2 h-2 bg-red-400 rounded-full opacity-70 animate-float2"></div>
  <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-float3"></div>

  <style>{`
    @keyframes float1 {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(15px, -20px); }
    }

    @keyframes float2 {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(-20px, 15px); }
    }

    @keyframes float3 {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(12px, 18px); }
    }

    @keyframes float4 {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(-15px, -18px); }
    }

    @keyframes float5 {
      0%, 100% { transform: translate(-50%, -50%); }
      50% { transform: translate(calc(-50% + 10px), calc(-50% - 15px)); }
    }

    .animate-float1 { animation: float1 8s ease-in-out infinite; }
    .animate-float2 { animation: float2 10s ease-in-out infinite; }
    .animate-float3 { animation: float3 12s ease-in-out infinite; }
    .animate-float4 { animation: float4 9s ease-in-out infinite; }
    .animate-float5 { animation: float5 11s ease-in-out infinite; }
  `}</style>
</div>

          {/* Bottom arrow */}
          <button className="absolute bottom-10 right-24 w-12 h-12 bg-white/60 text-black rounded hover:scale-105 transition">
            ←
          </button>
        </div>
      </section>
    </div>
  );
}
