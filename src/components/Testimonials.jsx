const testimonials = [
  {
    quote:
      'Great True Vine has transformed my daughter. In two years, she went from being shy and reserved to leading her class debate team. The teachers truly care.',
    name: 'Mrs. Aisha Okafor',
    role: 'Parent – Primary 4',
    initials: 'AO',
    avatarBg: 'bg-blue-500',
  },
  {
    quote:
      "The combination of academic rigour and Christian values is exactly what we were looking for. Our son is thriving, and we couldn't be happier.",
    name: 'Mr. Chukwudi Eze',
    role: 'Parent – Primary 2',
    initials: 'CE',
    avatarBg: 'bg-wine-500',
  },
  {
    quote:
      'From the cleanliness of the school to the warmth of every staff member — it is clear that Great True Vine genuinely puts children first. Highly recommended!',
    name: 'Mrs. Ngozi Balogun',
    role: 'Parent – Primary 5',
    initials: 'NB',
    avatarBg: 'bg-blue-500',
  },
]

export default function Testimonials() {
  return (
    <section className="py-22 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-wine-500 mb-2.5">
            Parent Voices
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-blue-800">What Families Are Saying</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-blue-50 rounded-xl p-7 border-l-4 border-blue-500">
              <div className="text-4xl text-blue-500 font-serif leading-none mb-3">&ldquo;</div>
              <p className="text-gray-700 leading-relaxed text-[15px] mb-5">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-[42px] h-[42px] rounded-full ${t.avatarBg} text-white flex items-center justify-center font-semibold text-sm shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm text-blue-800">{t.name}</div>
                  <div className="text-[13px] text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
