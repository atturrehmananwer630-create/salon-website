import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Trash2, X } from 'lucide-react';
import {
  SALON_SERVICES,
  SIGNATURE_PACKAGES,
  STUDIO_CONTACT,
  formatPkr,
} from '../data/salonData';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceIds: string[];
  selectedPackageId: string | null;
  onRemoveService: (serviceId: string) => void;
  onClearPackage: () => void;
  onResetSelection: () => void;
}

interface BookingReceipt {
  reference: string;
  clientName: string;
  clientPhone: string;
  preferredDate: string;
  preferredTime: string;
  totalPkr: number;
  summaryLines: string[];
}

const TIME_SLOTS = [
  '11:30 AM',
  '1:00 PM',
  '3:00 PM',
  '5:00 PM',
  '7:00 PM',
  '8:30 PM',
];

const STORAGE_KEY = 'maison_anwar_last_booking';

export function BookingDrawer({
  isOpen,
  onClose,
  selectedServiceIds,
  selectedPackageId,
  onRemoveService,
  onClearPackage,
  onResetSelection,
}: BookingDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[2]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedServices = SALON_SERVICES.filter((s) =>
    selectedServiceIds.includes(s.id)
  );
  const selectedPackage = selectedPackageId
    ? SIGNATURE_PACKAGES.find((p) => p.id === selectedPackageId) ?? null
    : null;

  const subtotalPkr =
    selectedServices.reduce((sum, s) => sum + s.pricePkr, 0) +
    (selectedPackage ? selectedPackage.pricePkr : 0);

  const totalMinutes = selectedServices.reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildMessageText = (info: BookingReceipt) => {
    return [
      `Hello ${STUDIO_CONTACT.brandName}, I would like to book an appointment.`,
      `Ref: ${info.reference}`,
      `Name: ${info.clientName}`,
      `Phone: ${info.clientPhone}`,
      `Date & Time: ${info.preferredDate} at ${info.preferredTime}`,
      info.summaryLines.length > 0
        ? `Services:\n- ${info.summaryLines.join('\n- ')}`
        : 'Services: Consultation / To be selected in studio',
      info.totalPkr > 0 ? `Estimated Total: ${formatPkr(info.totalPkr)}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const trimmedPhone = clientPhone.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (!preferredDate) {
      setFormError('Please choose your preferred appointment date.');
      return;
    }

    setFormError('');

    const summaryLines: string[] = [];
    if (selectedPackage) {
      summaryLines.push(`${selectedPackage.name} (${formatPkr(selectedPackage.pricePkr)})`);
    }
    selectedServices.forEach((s) => {
      summaryLines.push(`${s.name} (${formatPkr(s.pricePkr)})`);
    });

    const newReceipt: BookingReceipt = {
      reference: `MA-${String(Date.now()).slice(-5)}`,
      clientName: trimmedName,
      clientPhone: trimmedPhone,
      preferredDate,
      preferredTime,
      totalPkr: subtotalPkr,
      summaryLines,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newReceipt));
    } catch {
      // Ignore storage quota errors
    }

    setReceipt(newReceipt);
  };

  const handleStartNew = () => {
    setReceipt(null);
    setClientName('');
    setClientPhone('');
    setNotes('');
    onResetSelection();
  };

  const formatDuration = (mins: number) => {
    if (mins === 0) return '';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m} min`;
    if (m === 0) return `${h} hr`;
    return `${h} hr ${m} min`;
  };

  const whatsappText = receipt ? encodeURIComponent(buildMessageText(receipt)) : '';
  const mailSubject = receipt
    ? encodeURIComponent(`Appointment Request ${receipt.reference} — ${receipt.clientName}`)
    : '';
  const mailBody = receipt ? encodeURIComponent(buildMessageText(receipt)) : '';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Appointment booking drawer"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close booking drawer"
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/50 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer panel */}
      <div className="relative w-full max-w-lg bg-canvas h-full flex flex-col border-l border-hairline">
        {/* Drawer Header */}
        <div className="px-6 md:px-8 h-20 flex items-center justify-between border-b border-hairline shrink-0">
          <div>
            <h2 className="font-display text-2xl font-medium text-obsidian">
              {receipt ? 'Request Confirmed' : 'Your Appointment'}
            </h2>
            <p className="text-[12px] text-muted tabular-nums">
              Direct line: {STUDIO_CONTACT.phoneDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-10 h-10 inline-flex items-center justify-center text-obsidian hover:bg-stone transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 md:px-8 py-6">
          {receipt ? (
            <div className="space-y-6">
              <div className="p-6 bg-surface border border-hairline">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-bronze shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="text-[12px] uppercase tracking-wider text-bronze">
                      Reference {receipt.reference}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-obsidian">
                      Thank you, {receipt.clientName}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">
                      Your request has been saved. Send it directly to our salon desk on
                      WhatsApp or email to lock your slot immediately.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 pt-5 border-t border-hairline space-y-3 text-[14px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Date &amp; Time</dt>
                    <dd className="text-obsidian font-medium tabular-nums">
                      {receipt.preferredDate} · {receipt.preferredTime}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Phone</dt>
                    <dd className="text-obsidian tabular-nums">{receipt.clientPhone}</dd>
                  </div>
                  {receipt.summaryLines.length > 0 && (
                    <div className="pt-2 border-t border-hairline/70">
                      <dt className="text-muted mb-2">Selected Treatments</dt>
                      <dd className="space-y-1 text-obsidian">
                        {receipt.summaryLines.map((line) => (
                          <div key={line} className="text-[13px] tabular-nums">
                            {line}
                          </div>
                        ))}
                      </dd>
                    </div>
                  )}
                  {receipt.totalPkr > 0 && (
                    <div className="flex justify-between gap-4 pt-3 border-t border-hairline">
                      <dt className="text-obsidian font-medium">Estimated Total</dt>
                      <dd className="text-obsidian font-semibold tabular-nums">
                        {formatPkr(receipt.totalPkr)}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="space-y-3">
                <a
                  href={`${STUDIO_CONTACT.whatsappHref}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-[14px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp ({STUDIO_CONTACT.phoneDisplay})</span>
                </a>
                <a
                  href={`${STUDIO_CONTACT.emailHref}?subject=${mailSubject}&body=${mailBody}`}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-[14px] font-medium text-obsidian bg-surface border border-hairline hover:border-obsidian transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email {STUDIO_CONTACT.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleStartNew}
                  className="w-full py-2.5 text-[13px] text-muted hover:text-obsidian transition-colors cursor-pointer"
                >
                  Start another booking
                </button>
              </div>
            </div>
          ) : (
            <form id="booking-drawer-form" onSubmit={handleSubmit} className="space-y-8">
              {/* Selected items list */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-[12px] uppercase tracking-widest text-muted">
                    Selected Treatments
                  </h3>
                  {totalMinutes > 0 && (
                    <span className="text-[12px] text-muted tabular-nums">
                      Est. {formatDuration(totalMinutes)}
                    </span>
                  )}
                </div>

                {!selectedPackage && selectedServices.length === 0 ? (
                  <div className="p-5 bg-surface border border-hairline text-[14px] text-muted leading-relaxed">
                    No treatments selected yet. You can book a general consultation now, or
                    pick services from the price menu below to see an instant estimate.
                  </div>
                ) : (
                  <div className="divide-y divide-hairline border-y border-hairline bg-surface px-4">
                    {selectedPackage && (
                      <div className="py-3.5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-[14px] font-medium text-obsidian truncate">
                            {selectedPackage.name}
                          </p>
                          <p className="text-[12px] text-muted tabular-nums">
                            Package · {selectedPackage.duration}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-[14px] font-semibold text-obsidian tabular-nums">
                            {formatPkr(selectedPackage.pricePkr)}
                          </span>
                          <button
                            type="button"
                            onClick={onClearPackage}
                            aria-label={`Remove ${selectedPackage.name}`}
                            className="p-1 text-muted hover:text-obsidian cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                    {selectedServices.map((service) => (
                      <div
                        key={service.id}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-[14px] font-medium text-obsidian truncate">
                            {service.name}
                          </p>
                          <p className="text-[12px] text-muted tabular-nums">
                            {service.duration}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-[14px] font-semibold text-obsidian tabular-nums">
                            {formatPkr(service.pricePkr)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveService(service.id)}
                            aria-label={`Remove ${service.name}`}
                            className="p-1 text-muted hover:text-obsidian cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Client Details Form */}
              <div className="space-y-4">
                <h3 className="text-[12px] uppercase tracking-widest text-muted">
                  Guest Details
                </h3>

                <div>
                  <label
                    htmlFor="drawer-name"
                    className="block text-[13px] font-medium text-espresso mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Ayesha Siddiqui"
                    className="w-full px-3.5 py-2.5 bg-surface border border-hairline text-[14px] text-obsidian placeholder:text-muted/60 focus:border-obsidian focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="drawer-phone"
                    className="block text-[13px] font-medium text-espresso mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="drawer-phone"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="0300 0000000"
                    className="w-full px-3.5 py-2.5 bg-surface border border-hairline text-[14px] text-obsidian tabular-nums placeholder:text-muted/60 focus:border-obsidian focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="drawer-date"
                      className="block text-[13px] font-medium text-espresso mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="drawer-date"
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-surface border border-hairline text-[14px] text-obsidian tabular-nums focus:border-obsidian focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="drawer-time"
                      className="block text-[13px] font-medium text-espresso mb-1.5"
                    >
                      Time Slot
                    </label>
                    <select
                      id="drawer-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-surface border border-hairline text-[14px] text-obsidian focus:border-obsidian focus:outline-none"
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
                    htmlFor="drawer-notes"
                    className="block text-[13px] font-medium text-espresso mb-1.5"
                  >
                    Occasion or Notes (Optional)
                  </label>
                  <textarea
                    id="drawer-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Bridal event timing, hair length, or stylist preference"
                    className="w-full px-3.5 py-2.5 bg-surface border border-hairline text-[14px] text-obsidian placeholder:text-muted/60 focus:border-obsidian focus:outline-none resize-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-[13px] text-red-700 font-medium">
                    {formError}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {!receipt && (
          <div className="px-6 md:px-8 py-5 border-t border-hairline bg-surface shrink-0 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] text-muted">Estimated Total</span>
              <span className="font-display text-2xl font-medium text-obsidian tabular-nums">
                {subtotalPkr > 0 ? formatPkr(subtotalPkr) : 'Consultation'}
              </span>
            </div>
            <button
              type="submit"
              form="booking-drawer-form"
              className="w-full py-3.5 text-[14px] font-medium text-surface bg-obsidian hover:bg-espresso transition-colors cursor-pointer"
            >
              Confirm Appointment Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
