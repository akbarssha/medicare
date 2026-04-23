
export default function Forestttt() {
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

<div className="absolute top-10 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
<div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>


          {/* Bottom arrow */}
          <button className="absolute bottom-10 right-24 w-12 h-12 bg-white/60 text-black rounded hover:scale-105 transition">
            ←
          </button>
        </div>
      </section>
    </div>
  );
}
