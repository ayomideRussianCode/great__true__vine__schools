import ImagePlaceholder from './ImagePlaceholder.jsx'

const stats = [
  { value: '800+', label: 'Enrolled Students' },
  { value: '100%', label: 'Dedicated Teachers' },
  { value: '98%', label: 'Pass Rate' },
  { value: '15+', label: 'Awards Won' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-800 to-wine-500 px-6 py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-4">
            Nurturing Futures Since 2005
          </div>
          <h1 className="font-display text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Growing Minds,
            <br />
            <span className="text-wine-200">Shaping Leaders</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed mb-9 max-w-md">
            At Great True Vine Primary School, every child is a seed of greatness. We
            provide a nurturing, Christ-centred environment where academic
            excellence and strong values take root and flourish.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#admissions"
              className="bg-wine-500 hover:bg-wine-700 text-white font-semibold text-sm px-7 py-3 rounded transition-colors"
            >
              Apply for Admission
            </a>
            <a
              href="#about"
              className="border-2 border-white/70 hover:bg-white/10 hover:border-white text-white font-semibold text-sm px-7 py-2.5 rounded transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative">
          {/* Replace this placeholder with /public/images/hero.jpg */}
          <ImagePlaceholder
            label="Hero Image Goes Here"
            // hint="Recommended: 800 × 600px"
            className="h-[380px] w-full bg-white/10 border-white/30 text-white/70"
          />
          <div className="absolute -bottom-5 -right-3 bg-wine-500 text-white rounded-xl px-5 py-3.5 text-center shadow-xl">
            <div className="font-display font-extrabold text-3xl">20+</div>
            <div className="text-[11px] uppercase tracking-wide opacity-85">
              Years of Excellence
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white/10 backdrop-blur border border-white/20 rounded-lg px-6 py-5 text-center text-white"
          >
            <div className="font-display font-extrabold text-3xl">{s.value}</div>
            <div className="text-sm opacity-80 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
