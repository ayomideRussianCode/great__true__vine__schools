import { useState } from 'react'

const contactDetails = [
  {
    title: 'Address',
    value: '18/20 Adebambo Street,\n Off Adealu Road,\n Dopemu,\nLagos State, Nigeria',
    icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
  },
  {
    title: 'Phone',
    value: '+234 800 000 0000',
    icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.48 2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  },
  {
    title: 'Email',
    value: 'info@truevine.edu.ng',
    icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
  },
]

const initialForm = { firstName: '', lastName: '', email: '', subject: 'Admissions Enquiry', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Wire this up to your backend / email service (e.g. Formspree, EmailJS, or a custom API route).
    console.log('Contact form submitted:', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <section id="contact" className="py-22 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-wine-500 mb-3">
            Get In Touch
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-blue-800 mb-5">
            We&rsquo;d Love to Hear From You
          </h2>
          <p className="text-gray-500 leading-relaxed mb-9">
            Whether you have questions about admissions, our curriculum, or
            just want to schedule a school visit — our team is always happy
            to help.
          </p>

          <div className="flex flex-col gap-5">
            {contactDetails.map((c) => (
              <div key={c.title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A4A8A" strokeWidth="2">
                    {c.icon}
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-blue-800 text-sm">{c.title}</div>
                  <div className="text-gray-500 text-sm mt-0.5 whitespace-pre-line leading-relaxed">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact form */}
        <div className="bg-gray-50 rounded-2xl p-9">
          <h3 className="font-bold text-xl text-blue-800 mb-6">Send Us a Message</h3>

          {submitted && (
            <div className="mb-5 text-sm bg-blue-50 text-blue-700 border border-blue-200 rounded-lg px-4 py-3">
              Thank you — your message has been received. We&rsquo;ll be in touch soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[13px] font-semibold text-gray-700 block mb-1.5">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="Emeka"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-sm text-gray-900 outline-none bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                />
              </div>
              <div>
                <label className="text-[13px] font-semibold text-gray-700 block mb-1.5">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Obi"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-sm text-gray-900 outline-none bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                />
              </div>
            </div>

            <div>
              <label className="text-[13px] font-semibold text-gray-700 block mb-1.5">Email Address</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="emeka@example.com"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-sm text-gray-900 outline-none bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              />
            </div>

            <div>
              <label className="text-[13px] font-semibold text-gray-700 block mb-1.5">Subject</label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-sm text-gray-900 outline-none bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              >
                <option>Admissions Enquiry</option>
                <option>School Visit Request</option>
                <option>General Question</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="text-[13px] font-semibold text-gray-700 block mb-1.5">Message</label>
              <textarea
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-sm text-gray-900 outline-none bg-white resize-y focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-wine-500 hover:bg-wine-700 text-white font-semibold text-sm py-3 rounded transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
