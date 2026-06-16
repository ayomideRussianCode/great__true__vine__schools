const programs = [
  {
    emoji: '📚',
    title: 'Core Academics',
    desc: 'English Language, Mathematics, Basic Science & Technology, Social Studies, and more — aligned with the national curriculum.',
    accent: 'border-t-blue-500',
  },
  {
    emoji: '🎨',
    title: 'Arts & Creativity',
    desc: 'Fine arts, music, drama, and cultural studies that nurture imagination and creative expression from an early age.',
    accent: 'border-t-wine-500',
  },
  {
    emoji: '💻',
    title: 'ICT & Digital Skills',
    desc: 'Computer literacy and digital skills introduced early to prepare children for a technology-driven world.',
    accent: 'border-t-blue-500',
  },
  {
    emoji: '⚽',
    title: 'Sports & Physical Education',
    desc: 'Football, athletics, table tennis, and more — building teamwork, discipline, and a healthy lifestyle.',
    accent: 'border-t-wine-500',
  },
  {
    emoji: '🙏',
    title: 'Christian Religious Studies',
    desc: 'Faith-based education woven through school life, building strong moral character and values that last a lifetime.',
    accent: 'border-t-blue-500',
  },
  {
    emoji: '🌍',
    title: 'Extracurricular Clubs',
    desc: 'Debate, quiz, spelling bee, scouts, environmental club, and more — developing well-rounded individuals.',
    accent: 'border-t-wine-500',
  },
]

export default function Academics() {
  return (
    <section id="academics" className="py-22 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-wine-500 mb-2.5">
            What We Offer
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-blue-800 leading-tight max-w-lg mx-auto mb-3">
            A Complete Primary-Secondary School Education
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
            Our curriculum is structured to develop the whole child —
            intellectually, physically, socially, and spiritually.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((p) => (
            <div
              key={p.title}
              className={`bg-white border border-gray-200 ${p.accent} border-t-4 rounded-xl p-7 transition-all hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="text-3xl mb-4">{p.emoji}</div>
              <h3 className="font-bold text-[17px] text-blue-800 mb-2.5">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
