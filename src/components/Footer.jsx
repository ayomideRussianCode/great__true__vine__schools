const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white/80 pt-14 pb-7 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div>
                <img
                  src="/images/great-true-vine.png"
                  alt="Great True Vine Primary School logo"
                  className="w-12 h-12 object-contain"
                />{" "}
              </div>
              <div>
                <div className="font-display text-white font-bold text-base">
                  Great True Vine Primary School
                </div>
                <div className="text-[11px] text-white/50 tracking-wide">
                  Nurturing Futures Since 2005
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-[260px]">
              Growing minds, shaping leaders, and building futures through
              faith-rooted, excellence-driven education.
            </p>
          </div>

          <div>
            <div className="font-bold text-white text-sm mb-5 tracking-wide uppercase">
              Quick Links
            </div>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-white/65 text-sm hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-bold text-white text-sm mb-5 tracking-wide uppercase">
              School Hours
            </div>
            <div className="flex flex-col gap-2 text-sm text-white/65">
              <div>Mon – Fri</div>
              <div className="text-white font-semibold">7:00 AM – 5:00 PM</div>
              <div className="mt-2">Saturday</div>
              <div className="text-white font-semibold">Closed</div>
              <div className="mt-2">Sunday</div>
              <div className="text-white font-semibold">Closed</div>
            </div>
          </div>

          <div>
            <div className="font-bold text-white text-sm mb-5 tracking-wide uppercase">
              Follow Us
            </div>
            <div className="flex gap-3 mb-5">
              {["f", "in", "IG"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-[38px] h-[38px] rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold text-sm transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed">
              Stay connected for news, events, and updates from Great True Vine.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[13px] text-white/45">
            © {new Date().getFullYear()} Great True Vine Primary School. All
            rights reserved.
          </div>
          <div className="flex gap-5">
            <a
              href="#"
              className="text-[13px] text-white/45 hover:text-white/70"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[13px] text-white/45 hover:text-white/70"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
