import ImagePlaceholder from './ImagePlaceholder.jsx'

const news = [
  {
    tag: 'Event',
    tagColor: 'bg-wine-500',
    date: 'June 20, 2026',
    title: 'Annual Inter-House Sports Competition 2026',
    desc: 'All four houses will compete in a full day of athletics, team sports, and friendly competition. Parents are warmly invited.',
  },
  {
    tag: 'News',
    tagColor: 'bg-blue-500',
    date: 'June 5, 2026',
    title: 'Great True Vine Wins State Spelling Bee Championship',
    desc: "Our Primary 5 pupil, Chiamaka Osei, clinched first place at this year's state-level competition, bringing home the gold.",
  },
  {
    tag: 'Notice',
    tagColor: 'bg-wine-500',
    date: 'May 28, 2026',
    title: 'New Library Block Now Open to All Pupils',
    desc: 'We are thrilled to announce the opening of our newly expanded school library — over 3,000 books and a quiet reading lounge.',
  },
]

export default function News() {
  return (
    <section id="news" className="py-22 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-11">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-wine-500 mb-2.5">
              Latest Updates
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-blue-800">News &amp; Events</h2>
          </div>
          <a
            href="#"
            className="text-blue-500 font-semibold text-sm border-b-2 border-blue-500 pb-0.5 hover:text-blue-700 hover:border-blue-700"
          >
            View All →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="relative">
                {/* Replace with real event photo */}
                <ImagePlaceholder label="Photo" className="h-44 w-full rounded-none" />
                <span
                  className={`absolute top-3 left-3 ${item.tagColor} text-white text-[11px] font-semibold px-2.5 py-1 rounded`}
                >
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="text-xs text-gray-400 mb-2">{item.date}</div>
                <h3 className="font-bold text-base text-blue-800 mb-2 leading-snug">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                <a href="#" className="inline-block mt-3.5 text-blue-500 font-semibold text-[13px]">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
