import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Forestt() {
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

          {/* Scattered floating social logos */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-24 left-12 text-white/80 text-3xl animate-bounce"><FaFacebookF /></div>
            <div className="absolute top-40 right-32 text-white/70 text-4xl" style={{ animation: 'float1 6s ease-in-out infinite' }}><FaInstagram /></div>
            <div className="absolute bottom-40 left-24 text-white/75 text-3xl" style={{ animation: 'float2 7s ease-in-out infinite' }}><FaTwitter /></div>
            <div className="absolute bottom-28 right-40 text-white/80 text-4xl" style={{ animation: 'float3 5s ease-in-out infinite' }}><FaYoutube /></div>
            <div className="absolute top-1/2 left-1/2 text-white/60 text-2xl" style={{ animation: 'float4 8s ease-in-out infinite' }}>🌍</div>

            <style>{`
              @keyframes float1 {
                0%,100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
                50% { transform: translateY(-20px) translateX(10px) rotate(8deg); }
              }
              @keyframes float2 {
                0%,100% { transform: translateY(0px) translateX(0px); }
                50% { transform: translateY(15px) translateX(-12px); }
              }
              @keyframes float3 {
                0%,100% { transform: translateY(0px) scale(1); }
                50% { transform: translateY(-18px) scale(1.1); }
              }
              @keyframes float4 {
                0%,100% { transform: translate(-50%, -50%) rotate(0deg); }
                50% { transform: translate(-50%, calc(-50% - 16px)) rotate(12deg); }
              }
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
