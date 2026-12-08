import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { Locale, PageRoute } from '../types/jewelry';

interface FooterProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ locale, onNavigate }: FooterProps) {
  const copy = UI_COPY[locale];

  return (
    <footer className="border-t border-[#E7E2DA] bg-[#F3F0EB] text-[#1C1917]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-display text-2xl font-semibold tracking-[0.12em]">
              {BRAND_INFO.shortMark}
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#57534E]">
              {copy.footer.tagline}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#78716C]">
              {copy.footer.sampleDisclaimer}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#78716C]">
              {copy.footer.linksLabel}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#44403C]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-[#1C1917] hover:underline underline-offset-4"
                >
                  {copy.nav.catalog}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#1C1917] hover:underline underline-offset-4"
                >
                  {copy.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="hover:text-[#1C1917] hover:underline underline-offset-4"
                >
                  {copy.nav.blog}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reviews')}
                  className="hover:text-[#1C1917] hover:underline underline-offset-4"
                >
                  {copy.nav.reviews}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('appointment')}
                  className="hover:text-[#1C1917] hover:underline underline-offset-4"
                >
                  {copy.topBar.bookLink}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#78716C]">
              {copy.footer.showroomLabel}
            </h3>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#44403C]">
              <p>{BRAND_INFO.address[locale]}</p>
              <p>{BRAND_INFO.hours[locale]}</p>
              <p className="text-xs text-[#78716C]">
                {BRAND_INFO.legalName} · CEO: {BRAND_INFO.ceo}
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#78716C]">
              {copy.footer.contactLabel}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#44403C]">
              <p>
                <a
                  href={BRAND_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#7F5E33] hover:underline underline-offset-4"
                >
                  Zalo: {BRAND_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={BRAND_INFO.phoneHref} className="hover:underline underline-offset-4">
                  Tel: {BRAND_INFO.phoneDisplay}
                </a>
              </p>
              <p className="break-all text-xs text-[#57534E]">{BRAND_INFO.email}</p>
              <p className="text-xs text-[#78716C]">otdqdiamondjewelry.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E2DDD5] pt-6 text-xs text-[#78716C]">
          <p>{copy.footer.legalNote}</p>
        </div>
      </div>
    </footer>
  );
}
