export default function AdmissionsCTA() {
  return (
    <section id="admissions" className="py-20 px-6 bg-gradient-to-br from-wine-500 to-wine-700 text-white">
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-xs font-semibold uppercase tracking-widest text-white/65 mb-3.5">
          Join the Great True Vine Family
        </div>
        <h2 className="font-display text-3xl md:text-4xl mb-4 leading-tight">
          Admissions Open for 2026/2027
        </h2>
        <p className="text-white/80 text-lg leading-relaxed mb-9">
          Spaces are filling fast. Give your child the gift of an excellent
          education rooted in godly values. Begin the application process
          today.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#contact"
            className="border-2 border-white/50 hover:bg-white/10 hover:border-white text-white font-semibold text-sm px-7 py-3 rounded transition-colors"
          >
            Contact Us
          </a>
          <a
            href="#"
            className="bg-white hover:opacity-90 text-wine-500 font-bold text-sm px-7 py-3 rounded transition-opacity"
          >
            Download Prospectus
          </a>
        </div>
      </div>
    </section>
  )
}
