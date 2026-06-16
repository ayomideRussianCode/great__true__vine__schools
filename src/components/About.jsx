import ImagePlaceholder from './ImagePlaceholder.jsx'

const features = [
  {
    title: 'Academic Excellence',
    desc: 'Top results every year',
    bg: 'bg-blue-50',
    stroke: '#1A4A8A',
    icon: (
      <path d="M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5" />
    ),
  },
  {
    title: 'Values-Based',
    desc: 'Character first, always',
    bg: 'bg-wine-50',
    stroke: '#6B1A2A',
    icon: (
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    ),
  },
  {
    title: 'Safe Environment',
    desc: 'Children thrive here',
    bg: 'bg-blue-50',
    stroke: '#1A4A8A',
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </>
    ),
  },
  {
    title: 'Dedicated Staff',
    desc: 'Qualified teachers',
    bg: 'bg-wine-50',
    stroke: '#6B1A2A',
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="py-22 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image grid — replace placeholders with /public/images/about-1.jpg etc. */}
        <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[420px]">
          <ImagePlaceholder label="Add photo here" className="row-span-2 h-full" />
          <ImagePlaceholder label="Photo" className="h-full" />
          <ImagePlaceholder label="Photo" className="h-full" />
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-wine-500 mb-3">
            Who We Are
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-blue-800 leading-tight mb-5">
            A School Built on Faith, Excellence &amp; Love
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Great True Vine Primary School was founded on the conviction that every
            child deserves a quality education rooted in strong values. We
            combine a rigorous national curriculum with character-building
            activities that prepare our pupils not just for the next class,
            but for life.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our trained, passionate teachers create a warm and stimulating
            learning environment where curiosity is celebrated, creativity
            flourishes, and no child is left behind.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center shrink-0`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={f.stroke} strokeWidth="2">
                    {f.icon}
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-sm text-blue-800">{f.title}</div>
                  <div className="text-[13px] text-gray-500 mt-0.5">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
