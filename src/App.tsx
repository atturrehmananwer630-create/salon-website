import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Check } from 'lucide-react';
import { Header } from './components/Header';
import { MediaFrame } from './components/MediaFrame';
import { PriceMenu } from './components/PriceMenu';
import { ContactSection } from './components/ContactSection';
import { BookingDrawer } from './components/BookingDrawer';
import {
  HERO_MEDIA,
  SERVICE_COLLECTIONS,
  SIGNATURE_PACKAGES,
  STUDIO_CONTACT,
  ServiceCategoryId,
  SalonService,
  formatPkr,
} from './data/salonData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleToggleService = (service: SalonService) => {
    setSelectedServiceIds((prev) =>
      prev.includes(service.id)
        ? prev.filter((id) => id !== service.id)
        : [...prev, service.id]
    );
  };

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    setBookingOpen(true);
  };

  const handleJumpToCategory = (category: Exclude<ServiceCategoryId, 'all'>) => {
    setActiveCategory(category);
    const el = document.getElementById('prices');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalSelectedCount = selectedServiceIds.length + (selectedPackageId ? 1 : 0);

  return (
    <div id="top" className="min-h-screen bg-canvas text-obsidian flex flex-col">
      <Header
        selectedCount={totalSelectedCount}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <main className="flex-1">
        {/* 1. Editorial Split Hero */}
        <section className="pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="max-w-[1240px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Narrative */}
              <div className="lg:col-span-5 flex flex-col justify-between py-2">
                <div>
                  <p className="text-[12px] tracking-widest uppercase text-bronze mb-5">
                    {STUDIO_CONTACT.tagline}
                  </p>
                  <h1 className="font-display text-[clamp(2.5rem,4.6vw,4rem)] font-normal leading-[1.04] tracking-tight text-obsidian text-balance">
                    Timeless Beauty, Tailored With Restraint
                  </h1>
                  <p className="mt-6 text-[15px] md:text-[16px] leading-[1.7] text-muted max-w-md">
                    A private designer salon dedicated to precision hair couture,
                    luminous bridal artistry, and restorative skin rituals. Full
                    service tariff published transparently below.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href="#prices"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>View Prices</span>
                      <ArrowDownRight className="w-4 h-4" strokeWidth={1.6} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setBookingOpen(true)}
                      className="px-6 py-3.5 text-[14px] font-medium text-obsidian border border-obsidian/25 hover:border-obsidian transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>

                {/* Quiet direct contact anchor */}
                <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-[13px]">
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="text-obsidian font-medium hover:text-bronze transition-colors tabular-nums"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                  <span className="hidden sm:inline text-hairline" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={STUDIO_CONTACT.emailHref}
                    className="text-muted hover:text-obsidian transition-colors break-all"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </div>
              </div>

              {/* Right Hero Media */}
              <div className="lg:col-span-7">
                <div className="w-full h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] overflow-hidden bg-stone">
                  <MediaFrame
                    src={HERO_MEDIA.imageUrl}
                    alt={HERO_MEDIA.imageAlt}
                    fallbackLabel="Maison Anwar Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column studio highlight strip */}
            <div className="mt-12 md:mt-16 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <p className="text-[12px] uppercase tracking-wider text-muted">Direct Line</p>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="mt-1.5 block text-[15px] font-medium text-obsidian hover:text-bronze transition-colors tabular-nums"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-wider text-muted">Business Email</p>
                <a
                  href={STUDIO_CONTACT.emailHref}
                  className="mt-1.5 block text-[15px] font-medium text-obsidian hover:text-bronze transition-colors break-all"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-wider text-muted">Opening Hours</p>
                <p className="mt-1.5 text-[15px] text-obsidian tabular-nums">
                  {STUDIO_CONTACT.hours}
                </p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-wider text-muted">Bridal Service</p>
                <p className="mt-1.5 text-[15px] text-obsidian">
                  {STUDIO_CONTACT.serviceArea}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Signature Lookbook Collections */}
        <section
          id="collections"
          className="py-20 md:py-28 border-t border-hairline bg-surface scroll-mt-20"
        >
          <div className="max-w-[1240px] mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <p className="text-[12px] tracking-widest uppercase text-bronze mb-3">
                  The Atelier Disciplines
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-normal leading-[1.08] tracking-tight text-obsidian text-balance">
                  Four Signature Collections
                </h2>
              </div>
              <a
                href="#prices"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-obsidian border-b border-obsidian pb-1 hover:text-bronze hover:border-bronze transition-colors whitespace-nowrap shrink-0"
              >
                <span>Browse Full Tariff</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {SERVICE_COLLECTIONS.map((item) => (
                <article key={item.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => handleJumpToCategory(item.id)}
                    className="block w-full aspect-[4/3] overflow-hidden bg-stone cursor-pointer text-left"
                    aria-label={`View ${item.title} services and prices`}
                  >
                    <MediaFrame
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="pt-5 flex flex-col flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl md:text-[28px] font-medium text-obsidian">
                        {item.index}. {item.title}
                      </h3>
                      <span className="text-[14px] font-medium text-obsidian tabular-nums whitespace-nowrap">
                        From {formatPkr(item.startingPricePkr)}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted max-w-lg">
                      {item.subtitle}
                    </p>
                    <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between">
                      <span className="text-[12px] text-muted tabular-nums">
                        {item.serviceCount} curated treatments
                      </span>
                      <button
                        type="button"
                        onClick={() => handleJumpToCategory(item.id)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-obsidian hover:text-bronze transition-colors cursor-pointer"
                      >
                        <span>View prices</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Signature Curated Packages (Obsidian contrast band) */}
        <section id="packages" className="py-20 md:py-28 bg-obsidian text-canvas scroll-mt-20">
          <div className="max-w-[1240px] mx-auto px-6 md:px-10">
            <div className="max-w-xl mb-14">
              <p className="text-[12px] tracking-widest uppercase text-bronze-light mb-3">
                Curated Suites
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-normal leading-[1.08] tracking-tight text-canvas text-balance">
                Bridal &amp; Seasonal Packages
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-canvas/75">
                Paired rituals offered at preferred suite pricing for brides and seasonal
                guests. Reserve directly online or call {STUDIO_CONTACT.phoneDisplay}.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {SIGNATURE_PACKAGES.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    className="flex flex-col p-7 md:p-8 border border-canvas/15 bg-espresso/40"
                  >
                    <p className="text-[12px] tracking-wider text-bronze-light tabular-nums">
                      Suite {pkg.index} · {pkg.duration}
                    </p>
                    <h3 className="mt-3 font-display text-2xl md:text-[28px] font-normal text-canvas">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-canvas/70">{pkg.audience}</p>

                    <div className="mt-6 pb-6 border-b border-canvas/15">
                      <span className="font-display text-3xl md:text-4xl font-normal text-canvas tabular-nums">
                        {formatPkr(pkg.pricePkr)}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 text-[14px] text-canvas/85 flex-1">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-bronze-light shrink-0 mt-0.5"
                            strokeWidth={1.75}
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg.id)}
                      className={`mt-8 w-full py-3.5 text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-bronze-light text-obsidian'
                          : 'bg-canvas text-obsidian hover:bg-stone'
                      }`}
                    >
                      {isSelected ? 'Selected — Open Booking' : 'Reserve This Package'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Full Service Menu & Prices */}
        <PriceMenu
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onOpenBooking={() => setBookingOpen(true)}
        />

        {/* 5. Direct Contact & Inquiry */}
        <ContactSection />
      </main>

      {/* Quiet Luxury Footer */}
      <footer className="bg-obsidian text-canvas border-t border-canvas/10">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-14 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b border-canvas/15">
            <div>
              <p className="font-display text-3xl font-normal text-canvas">
                {STUDIO_CONTACT.brandName}
              </p>
              <p className="mt-2 text-[14px] text-canvas/70 max-w-sm">
                {STUDIO_CONTACT.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-[14px]">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="text-canvas hover:text-bronze-light transition-colors tabular-nums"
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
              <a
                href={STUDIO_CONTACT.emailHref}
                className="text-canvas/80 hover:text-bronze-light transition-colors break-all"
              >
                {STUDIO_CONTACT.email}
              </a>
              <a
                href={STUDIO_CONTACT.domainHref}
                className="text-canvas/70 hover:text-bronze-light transition-colors"
              >
                {STUDIO_CONTACT.domain}
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-canvas/60">
            <p>© {new Date().getFullYear()} {STUDIO_CONTACT.brandName}. All rights reserved.</p>
            <nav aria-label="Footer navigation" className="flex items-center gap-6">
              <a href="#collections" className="hover:text-canvas transition-colors">
                Collections
              </a>
              <a href="#packages" className="hover:text-canvas transition-colors">
                Packages
              </a>
              <a href="#prices" className="hover:text-canvas transition-colors">
                Prices
              </a>
              <a href="#contact" className="hover:text-canvas transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </footer>

      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedServiceIds={selectedServiceIds}
        selectedPackageId={selectedPackageId}
        onRemoveService={(id) =>
          setSelectedServiceIds((prev) => prev.filter((item) => item !== id))
        }
        onClearPackage={() => setSelectedPackageId(null)}
        onResetSelection={() => {
          setSelectedServiceIds([]);
          setSelectedPackageId(null);
        }}
      />
    </div>
  );
}
