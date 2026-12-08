import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CalendarCheck2, Clock, MapPin } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { AppointmentSubmission, Locale } from '../types/jewelry';
import { buildAppointmentZaloMessage, buildZaloUrlWithMessage } from '../utils/zalo';

interface AppointmentViewProps {
  locale: Locale;
  initialInterest?: string;
  onAppointmentSaved: (appt: AppointmentSubmission) => void;
  savedAppointments: AppointmentSubmission[];
}

const TIME_SLOTS = [
  '09:30 – 11:00',
  '11:00 – 12:30',
  '14:00 – 15:30',
  '15:30 – 17:30',
  '18:00 – 20:00',
];

export function AppointmentView({
  locale,
  initialInterest = '',
  onAppointmentSaved,
  savedAppointments,
}: AppointmentViewProps) {
  const copy = UI_COPY[locale];

  const [fullName, setFullName] = useState('');
  const [phoneOrZalo, setPhoneOrZalo] = useState('');
  const [interest, setInterest] = useState(
    initialInterest || PRODUCTS[0].name[locale]
  );
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [format, setFormat] = useState<'showroom' | 'online'>('showroom');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<AppointmentSubmission | null>(null);

  useEffect(() => {
    if (initialInterest) {
      setInterest(initialInterest);
    }
  }, [initialInterest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneOrZalo.trim() || !interest.trim() || !date.trim()) {
      setErrorMsg(copy.appointment.validationError);
      return;
    }

    setErrorMsg('');
    const submission: AppointmentSubmission = {
      id: `OTDQ-APT-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      phoneOrZalo: phoneOrZalo.trim(),
      interest: interest.trim(),
      date,
      timeSlot,
      format,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onAppointmentSaved(submission);
    setConfirmed(submission);
  };

  return (
    <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <h1 className="font-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
          {copy.appointment.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
          {copy.appointment.subtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {confirmed ? (
            <div
              className="border border-[#9A7442] bg-white p-6 sm:p-8"
              data-testid="appointment-confirmation"
            >
              <div className="flex items-center gap-2.5 text-[#7F5E33]">
                <CalendarCheck2 className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold">{confirmed.id}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#1C1917]">
                {copy.appointment.confirmedTitle}
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">{copy.appointment.confirmedDesc}</p>

              <dl className="mt-5 space-y-2 border-y border-[#E7E2DA] py-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">{copy.appointment.fullName.replace(' *', '')}</dt>
                  <dd className="font-semibold text-[#1C1917]">{confirmed.fullName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">{copy.appointment.phoneOrZalo.replace(' *', '')}</dt>
                  <dd className="tabular-nums font-semibold text-[#1C1917]">{confirmed.phoneOrZalo}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">{copy.appointment.interest.replace(' *', '')}</dt>
                  <dd className="text-right font-medium text-[#1C1917]">{confirmed.interest}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">{copy.appointment.date.replace(' *', '')}</dt>
                  <dd className="tabular-nums font-medium text-[#1C1917]">
                    {confirmed.date} · {confirmed.timeSlot}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#78716C]">{copy.appointment.format}</dt>
                  <dd className="font-medium text-[#1C1917]">
                    {confirmed.format === 'showroom'
                      ? copy.appointment.formatShowroom
                      : copy.appointment.formatOnline}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildZaloUrlWithMessage(
                    buildAppointmentZaloMessage(confirmed, locale)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1C1917] px-5 py-3 text-xs font-semibold text-white hover:bg-[#332E2A]"
                >
                  <span>{copy.appointment.confirmZaloBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(null);
                    setFullName('');
                    setPhoneOrZalo('');
                    setNotes('');
                  }}
                  className="rounded-sm border border-[#D6CFC5] px-4 py-3 text-xs font-medium text-[#44403C] hover:border-[#1C1917]"
                >
                  {copy.appointment.bookAnotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 border border-[#E7E2DA] bg-white p-6 sm:p-8"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="appt-name" className="block text-xs font-semibold text-[#1C1917]">
                    {copy.appointment.fullName}
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={locale === 'vi' ? 'Nguyễn Văn An' : 'Full Name'}
                    className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="appt-phone" className="block text-xs font-semibold text-[#1C1917]">
                    {copy.appointment.phoneOrZalo}
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    required
                    value={phoneOrZalo}
                    onChange={(e) => setPhoneOrZalo(e.target.value)}
                    placeholder="0775 986 181"
                    className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="appt-interest" className="block text-xs font-semibold text-[#1C1917]">
                  {copy.appointment.interest}
                </label>
                <input
                  id="appt-interest"
                  type="text"
                  required
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="appt-date" className="block text-xs font-semibold text-[#1C1917]">
                    {copy.appointment.date}
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="appt-time" className="block text-xs font-semibold text-[#1C1917]">
                    {copy.appointment.timeSlot}
                  </label>
                  <select
                    id="appt-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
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
                <span className="block text-xs font-semibold text-[#1C1917]">
                  {copy.appointment.format}
                </span>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFormat('showroom')}
                    aria-pressed={format === 'showroom'}
                    className={`rounded-sm border p-3 text-left text-xs transition-colors ${
                      format === 'showroom'
                        ? 'border-[#1C1917] bg-[#FAF9F7] font-semibold text-[#1C1917]'
                        : 'border-[#E7E2DA] bg-white text-[#57534E]'
                    }`}
                  >
                    {copy.appointment.formatShowroom}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat('online')}
                    aria-pressed={format === 'online'}
                    className={`rounded-sm border p-3 text-left text-xs transition-colors ${
                      format === 'online'
                        ? 'border-[#1C1917] bg-[#FAF9F7] font-semibold text-[#1C1917]'
                        : 'border-[#E7E2DA] bg-white text-[#57534E]'
                    }`}
                  >
                    {copy.appointment.formatOnline}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="appt-notes" className="block text-xs font-semibold text-[#1C1917]">
                  {copy.appointment.notes}
                </label>
                <textarea
                  id="appt-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#D6CFC5] bg-[#FAF9F7] px-3 py-2 text-sm text-[#1C1917] focus:border-[#9A7442] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-sm bg-[#1C1917] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#332E2A]"
              >
                {copy.appointment.submitBtn}
              </button>
            </form>
          )}
        </div>

        {/* Right Showroom Details & Recent Saved Bookings */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="border border-[#E7E2DA] bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              OTDQ Diamond Atelier
            </h2>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#57534E]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7442]" />
                <span>{BRAND_INFO.address[locale]}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7442]" />
                <span>{BRAND_INFO.hours[locale]}</span>
              </div>
            </div>

            <div className="mt-5 border-t border-[#F0ECE5] pt-4 text-xs">
              <div className="font-semibold text-[#1C1917]">
                {locale === 'vi' ? 'Cần tư vấn gấp?' : 'Need Immediate Assistance?'}
              </div>
              <a
                href={BRAND_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#7F5E33] hover:underline underline-offset-4"
              >
                <span>Zalo & Hotline: {BRAND_INFO.phoneDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {savedAppointments.length > 0 && (
            <div className="border border-[#E7E2DA] bg-[#F7F5F1] p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                {locale === 'vi' ? 'Lịch hẹn đã lưu gần đây' : 'Recent Saved Bookings'}
              </h3>
              <ul className="mt-3 divide-y divide-[#E7E2DA] text-xs">
                {savedAppointments.slice(0, 3).map((item) => (
                  <li key={item.id} className="py-2.5">
                    <div className="font-mono text-[11px] text-[#7F5E33]">{item.id}</div>
                    <div className="font-semibold text-[#1C1917]">{item.interest}</div>
                    <div className="tabular-nums text-[#57534E]">
                      {item.date} · {item.timeSlot}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
