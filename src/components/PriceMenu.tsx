import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  CATEGORY_TABS,
  SALON_SERVICES,
  SERVICE_COLLECTIONS,
  STUDIO_CONTACT,
  ServiceCategoryId,
  SalonService,
  formatPkr,
} from '../data/salonData';

interface PriceMenuProps {
  activeCategory: ServiceCategoryId;
  onCategoryChange: (category: ServiceCategoryId) => void;
  selectedServiceIds: string[];
  onToggleService: (service: SalonService) => void;
  onOpenBooking: () => void;
}

const FEATURED_HIGHLIGHT_COLUMNS: Array<{
  index: string;
  title: string;
  subtitle: string;
  serviceIds: string[];
}> = [
  {
    index: '01',
    title: 'Designer Haircuts',
    subtitle: 'Architectural precision shaping, cleanse, and tailored finish.',
    serviceIds: ['hair-signature-cut', 'hair-bridal-updo'],
  },
  {
    index: '02',
    title: 'Luxury Styling',
    subtitle: 'Signature blowouts, editorial waves, and event finishing.',
    serviceIds: ['hair-velvet-blowdry', 'hair-global-color'],
  },
  {
    index: '03',
    title: 'Hair Treatments',
    subtitle: 'Restorative smoothing, bond repair, and sunlit dimension.',
    serviceIds: ['hair-balayage', 'hair-keratin', 'hair-botox'],
  },
];

export function PriceMenu({
  activeCategory,
  onCategoryChange,
  selectedServiceIds,
  onToggleService,
  onOpenBooking,
}: PriceMenuProps) {
  const [query, setQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const visibleCategories =
      activeCategory === 'all'
        ? SERVICE_COLLECTIONS
        : SERVICE_COLLECTIONS.filter((c) => c.id === activeCategory);

    return visibleCategories
      .map((collection) => {
        const services = SALON_SERVICES.filter((service) => {
          if (service.category !== collection.id) return false;
          if (!normalizedQuery) return true;
          return (
            service.name.toLowerCase().includes(normalizedQuery) ||
            service.description.toLowerCase().includes(normalizedQuery)
          );
        });
        return { collection, services };
      })
      .filter((group) => group.services.length > 0);
  }, [activeCategory, query]);

  const totalSelectedAmount = useMemo(() => {
    return SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id)).reduce(
      (sum, s) => sum + s.pricePkr,
      0
    );
  }, [selectedServiceIds]);

  return (
    <section
      id="prices"
      className="py-20 md:py-28 border-t border-hairline bg-canvas scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-hairline">
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-widest uppercase text-bronze mb-3">
              Services &amp; Pricing
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-normal leading-[1.08] tracking-tight text-obsidian text-balance">
              Designer Haircuts, Styling &amp; Luxury Treatments
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted max-w-xl">
              Clear studio pricing displayed directly beneath every service. Every
              appointment uses authentic luxury formulations and begins with a private
              consultation.
            </p>
          </div>

          {/* Search input */}
          <div className="w-full lg:w-72 shrink-0">
            <label htmlFor="service-search" className="sr-only">
              Search salon services
            </label>
            <div className="relative flex items-center border-b border-obsidian/25 focus-within:border-obsidian transition-colors">
              <Search className="w-4 h-4 text-muted shrink-0" strokeWidth={1.6} />
              <input
                id="service-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search haircuts, keratin, bridal..."
                className="w-full bg-transparent py-2.5 pl-3 pr-8 text-[14px] text-obsidian placeholder:text-muted/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-0 p-1.5 text-muted hover:text-obsidian cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated 3-Column Featured Haircuts, Styling & Treatments Rate Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {FEATURED_HIGHLIGHT_COLUMNS.map((col) => {
            const colServices = col.serviceIds
              .map((id) => SALON_SERVICES.find((s) => s.id === id))
              .filter((s): s is SalonService => Boolean(s));

            return (
              <div
                key={col.index}
                className="flex flex-col bg-surface border border-hairline p-7 md:p-8"
              >
                <div className="pb-5 border-b border-hairline">
                  <p className="text-[12px] tracking-widest uppercase text-bronze tabular-nums">
                    {col.index}. {col.title}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {col.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-hairline flex-1">
                  {colServices.map((service) => {
                    const isSelected = selectedServiceIds.includes(service.id);
                    return (
                      <div key={service.id} className="py-5 first:pt-6 last:pb-1">
                        <h3 className="font-display text-[22px] leading-snug font-medium text-obsidian">
                          {service.name}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                          {service.description}
                        </p>
                        <div className="mt-3.5 flex items-center justify-between gap-4">
                          <div>
                            <p className="text-[18px] font-semibold text-obsidian tabular-nums">
                              {formatPkr(service.pricePkr)}
                            </p>
                            <p className="text-[12px] text-muted tabular-nums">
                              {service.duration}
                              {service.note ? ` · ${service.note}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleService(service)}
                            aria-pressed={isSelected}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-obsidian text-surface border-obsidian'
                                : 'bg-canvas text-obsidian border-hairline hover:border-obsidian'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Interactive Tariff Header */}
        <div className="mt-20 pt-12 border-t border-hairline flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] tracking-widest uppercase text-bronze mb-2">
              Complete Menu
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-normal text-obsidian">
              Full Salon Tariff
            </h3>
          </div>

          {selectedServiceIds.length > 0 && (
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-between sm:justify-start gap-3 px-4 py-2.5 text-[13px] font-medium text-obsidian border border-obsidian bg-surface hover:bg-stone transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {selectedServiceIds.length}{' '}
                {selectedServiceIds.length === 1 ? 'service' : 'services'} selected
              </span>
              <span aria-hidden="true" className="text-hairline">|</span>
              <span className="tabular-nums font-semibold">
                {formatPkr(totalSelectedAmount)}
              </span>
            </button>
          )}
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-6 flex flex-wrap items-center gap-1.5"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={`px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border ${
                  isActive
                    ? 'bg-obsidian text-surface border-obsidian'
                    : 'bg-transparent text-espresso border-hairline hover:border-obsidian/40'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Service Groups */}
        {filteredGroups.length === 0 ? (
          <div className="py-20 text-center border-b border-hairline">
            <p className="font-display text-2xl text-obsidian">
              No services match &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-[14px] text-muted">
              Try clearing your search or choosing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onCategoryChange('all');
              }}
              className="mt-6 px-5 py-2.5 text-[13px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors cursor-pointer"
            >
              Show All Services
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {filteredGroups.map(({ collection, services }) => (
              <div key={collection.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-obsidian">
                  <h4 className="font-display text-2xl md:text-3xl font-medium text-obsidian">
                    {collection.index}. {collection.title}
                  </h4>
                  <p className="text-[13px] text-muted tabular-nums">
                    From {formatPkr(collection.startingPricePkr)}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {services.length} {services.length === 1 ? 'service' : 'services'}
                  </p>
                </div>

                <div className="divide-y divide-hairline">
                  {services.map((service) => {
                    const isSelected = selectedServiceIds.includes(service.id);
                    return (
                      <div
                        key={service.id}
                        className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                      >
                        <div className="min-w-0 max-w-2xl">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h5 className="text-[16px] md:text-[17px] font-medium text-obsidian">
                              {service.name}
                            </h5>
                            <span className="text-[12px] text-muted tabular-nums">
                              {service.duration}
                              {service.note ? (
                                <>
                                  <span className="mx-1.5" aria-hidden="true">·</span>
                                  <span className="text-bronze">{service.note}</span>
                                </>
                              ) : null}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                            {service.description}
                          </p>
                          <p className="mt-2 text-[16px] font-semibold text-obsidian tabular-nums md:hidden">
                            {formatPkr(service.pricePkr)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                          <span className="hidden md:inline text-[17px] font-semibold text-obsidian tabular-nums whitespace-nowrap">
                            {formatPkr(service.pricePkr)}
                          </span>

                          <button
                            type="button"
                            onClick={() => onToggleService(service)}
                            aria-pressed={isSelected}
                            className={`inline-flex items-center justify-center gap-1.5 min-w-[104px] px-4 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                              isSelected
                                ? 'bg-obsidian text-surface border-obsidian'
                                : 'bg-surface text-obsidian border-hairline hover:border-obsidian'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                                <span>Select</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Transparent pricing note */}
        <p className="mt-12 pt-6 border-t border-hairline text-[13px] text-muted leading-relaxed">
          All rates are standard studio prices in PKR. Final quotes for extra-long hair
          treatments, custom bridal trials, or on-location bookings are confirmed during
          consultation. Call{' '}
          <a
            href={STUDIO_CONTACT.phoneHref}
            className="text-obsidian underline underline-offset-4 hover:text-bronze transition-colors tabular-nums"
          >
            {STUDIO_CONTACT.phoneDisplay}
          </a>{' '}
          or email{' '}
          <a
            href={STUDIO_CONTACT.emailHref}
            className="text-obsidian underline underline-offset-4 hover:text-bronze transition-colors break-all"
          >
            {STUDIO_CONTACT.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
