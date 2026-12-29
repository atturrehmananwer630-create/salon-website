import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SALON_SERVICES, STUDIO_CONTACT, formatPkr } from '../data/salonData';

const TIME_SLOTS = [
  '11:30 AM',
  '1:00 PM',
  '3:00 PM',
  '5:00 PM',
  '7:00 PM',
  '8:30 PM',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(SALON_SERVICES[0].id);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[2]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const chosenService =
    SALON_SERVICES.find((s) => s.id === selectedService) ?? SALON_SERVICES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!preferredDate) {
      setError('Please select a preferred appointment date.');
      return;
    }
    setError('');
    setSubmittedRef(`MA-${String(Date.now()).slice(-5)}`);
  };

  const summaryText = encodeURIComponent(
    [
      `Hello ${STUDIO_CONTACT.brandName},`,
      submittedRef ? `Booking Ref: ${submittedRef}` : '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      `Service: ${chosenService.name} (${formatPkr(chosenService.pricePkr)})`,
      preferredDate ? `Date & Time: ${preferredDate} at ${preferredTime}` : '',
      message.trim() ? `Notes: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-hairline bg-stone/50 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Prominent Direct Studio Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[12px] tracking-widest uppercase text-bronze mb-3">
                Booking &amp; Inquiries
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-normal leading-[1.08] tracking-tight text-obsidian text-balance">
                Reserve Your Visit or Contact Us
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Book your designer haircut, styling session, facial ritual, or bridal
                date online. For immediate assistance, reach our desk directly below.
              </p>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline">
              <div className="py-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] uppercase tracking-wider text-muted">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="mt-1.5 block font-display text-3xl text-obsidian hover:text-bronze transition-colors tabular-nums"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    aria-label={`Call ${STUDIO_CONTACT.phoneDisplay}`}
                    className="w-11 h-11 inline-flex items-center justify-center border border-hairline bg-surface text-obsidian hover:border-obsidian transition-colors"
                  >
                    <Phone className="w-4 h-4" strokeWidth={1.6} />
                  </a>
                  <a
                    href={STUDIO_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message on WhatsApp"
                    className="w-11 h-11 inline-flex items-center justify-center border border-hairline bg-surface text-obsidian hover:border-obsidian transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                  </a>
                </div>
              </div>

              <div className="py-6 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[12px] uppercase tracking-wider text-muted">
                    Business Email
                  </p>
                  <a
                    href={STUDIO_CONTACT.emailHref}
                    className="mt-1.5 block text-[16px] md:text-[18px] font-medium text-obsidian hover:text-bronze transition-colors break-all"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </div>
                <a
                  href={STUDIO_CONTACT.emailHref}
                  aria-label={`Email ${STUDIO_CONTACT.email}`}
                  className="w-11 h-11 inline-flex items-center justify-center border border-hairline bg-surface text-obsidian hover:border-obsidian transition-colors shrink-0"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.6} />
                </a>
              </div>

              <div className="py-6">
                <p className="text-[12px] uppercase tracking-wider text-muted">
                  Studio Hours
                </p>
                <p className="mt-1.5 text-[15px] text-obsidian tabular-nums">
                  {STUDIO_CONTACT.hours}
                </p>
                <p className="mt-1 text-[13px] text-muted">
                  {STUDIO_CONTACT.fridayBreak}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Fully Responsive Booking & Contact Form */}
          <div className="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-8 md:p-10">
            {submittedRef ? (
              <div className="py-6 space-y-5">
                <CheckCircle2 className="w-7 h-7 text-bronze" strokeWidth={1.6} />
                <div>
                  <p className="text-[12px] uppercase tracking-widest text-bronze">
                    Reference {submittedRef}
                  </p>
                  <h3 className="mt-1 font-display text-3xl text-obsidian">
                    Appointment request received, {name}
                  </h3>
                </div>
                <p className="text-[15px] leading-relaxed text-muted max-w-lg">
                  We have recorded your request for{' '}
                  <span className="text-obsidian font-medium">{chosenService.name}</span>{' '}
                  ({formatPkr(chosenService.pricePkr)}) on{' '}
                  <span className="text-obsidian tabular-nums">
                    {preferredDate} at {preferredTime}
                  </span>
                  . Forward it below for instant confirmation.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`${STUDIO_CONTACT.whatsappHref}?text=${summaryText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp {STUDIO_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={`${STUDIO_CONTACT.emailHref}?subject=${encodeURIComponent(
                      `Booking Request ${submittedRef} — ${name}`
                    )}&body=${summaryText}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium text-obsidian border border-hairline hover:border-obsidian transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Studio</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setPreferredDate('');
                      setMessage('');
                    }}
                    className="px-4 py-3 text-[13px] text-muted hover:text-obsidian cursor-pointer"
                  >
                    Book another appointment
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-obsidian">
                    Appointment &amp; Inquiry Form
                  </h3>
                  <p className="mt-1.5 text-[14px] text-muted">
                    Choose your preferred service and date — our desk confirms timing
                    and final pricing promptly.
                  </p>
                </div>

                {/* Service selector */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[13px] font-medium text-espresso mb-1.5"
                  >
                    Select Service
                  </label>
                  <select
                    id="booking-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian focus:border-obsidian focus:outline-none"
                  >
                    {SALON_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} — {formatPkr(service.pricePkr)} ({service.duration})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-espresso mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian placeholder:text-muted/60 focus:border-obsidian focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-medium text-espresso mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03000000000"
                      className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian tabular-nums placeholder:text-muted/60 focus:border-obsidian focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-[13px] font-medium text-espresso mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian tabular-nums focus:border-obsidian focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-time"
                      className="block text-[13px] font-medium text-espresso mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="contact-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian focus:border-obsidian focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-medium text-espresso mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian placeholder:text-muted/60 focus:border-obsidian focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-espresso mb-1.5"
                  >
                    Message or Notes (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Bridal event details, hair length, or special requests..."
                    className="w-full px-4 py-3 bg-canvas border border-hairline text-[14px] text-obsidian placeholder:text-muted/60 focus:border-obsidian focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-red-700 font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-[14px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Appointment
                  </button>
                  <span className="text-[12px] text-muted tabular-nums">
                    Estimated: <strong className="text-obsidian">{formatPkr(chosenService.pricePkr)}</strong>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
