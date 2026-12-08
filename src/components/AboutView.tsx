import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { Locale, PageRoute } from '../types/jewelry';
import { JewelryImage } from './JewelryImage';

interface AboutViewProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
}

export function AboutView({ locale, onNavigate }: AboutViewProps) {
  const copy = UI_COPY[locale];

  const pillars =
    locale === 'vi'
      ? [
          {
            title: '01. Nguồn gốc & Kiểm định chuẩn GIA / IGI',
            desc: 'Mỗi viên kim cương thiên nhiên và kim cương nuôi cấy CVD tại OTDQ đều có mã số khắc laser trên cạnh viên chủ, đối chiếu trực tiếp dưới kính hiển vi trước khi giao.',
          },
          {
            title: '02. Minh bạch công thức giá vỏ & viên chủ',
            desc: 'Kế thừa triết lý bán hàng tử tế từ otdqjewelry.com lên nền tảng mới otdqdiamondjewelry.com, khách hàng nắm rõ chi phí vỏ nhẫn 14K/18K/Platinum tách biệt với giá kim cương.',
          },
          {
            title: '03. Thiết kế 2D/3D & Chế tác theo ni tay',
            desc: 'Đội ngũ nghệ nhân dựng phối cảnh 3D chi tiết từng độ cao chấu, độ mảnh đai và độ sâu nạm đá tấm trước khi đúc và hoàn thiện thủ công.',
          },
          {
            title: '04. Đồng hành bảo dưỡng trọn đời',
            desc: 'Miễn phí làm sạch siêu âm, kiểm tra ổ chấu định kỳ và hỗ trợ nâng cấp, thu đổi viên chủ minh bạch theo chính sách OTDQ.',
          },
        ]
      : [
          {
            title: '01. GIA & IGI Certified Provenance',
            desc: 'Every natural and CVD lab-grown diamond carries a laser-inscribed girdle number verified live with loupe magnification prior to delivery.',
          },
          {
            title: '02. Transparent Setting & Stone Pricing',
            desc: 'Continuing the trusted legacy of otdqjewelry.com on our flagship otdqdiamondjewelry.com, we separate precious metal setting costs from center diamond pricing.',
          },
          {
            title: '03. Bespoke 2D/3D CAD & Hand Finishing',
            desc: 'Our jewelers render exact prong heights, shank tapers, and melee proportions in 3D before precision casting and hand-polishing.',
          },
          {
            title: '04. Lifetime Care & Trade-In Commitment',
            desc: 'Complimentary lifetime ultrasonic cleaning, prong inspection, and transparent upgrade trade-in terms.',
          },
        ];

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 items-stretch gap-10 border-b border-[#E7E2DA] pb-12 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#7F5E33]">
            {BRAND_INFO.legalName}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#1C1917] sm:text-5xl">
            {copy.about.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#57534E]">
            {copy.about.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
            {locale === 'vi'
              ? `Showroom tại ${BRAND_INFO.address.vi} dưới sự điều hành của CEO ${BRAND_INFO.ceo} (MST: ${BRAND_INFO.taxId}) chuyên sâu nhập khẩu kim cương thiên nhiên, kim cương nuôi cấy CVD, đá quý tự nhiên và chế tác nhẫn cưới, nhẫn cầu hôn cao cấp.`
              : `Led by CEO ${BRAND_INFO.ceo} (Tax ID: ${BRAND_INFO.taxId}) at ${BRAND_INFO.address.en}, OTDQ specializes in certified natural diamonds, CVD diamonds, fine gemstones, and bespoke bridal rings.`}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('appointment')}
              className="rounded-sm bg-[#1C1917] px-5 py-3 text-xs font-semibold text-white hover:bg-[#332E2A]"
            >
              {copy.topBar.bookLink}
            </button>
            <a
              href={BRAND_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-[#D6CFC5] bg-white px-5 py-3 text-xs font-semibold text-[#1C1917] hover:border-[#9A7442]"
            >
              Zalo: {BRAND_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#E7E2DA] bg-[#EFECE6] lg:h-full lg:aspect-auto">
            <JewelryImage
              src="/src/assets/images/atelier_craftsmanship_1796721517332.jpg"
              alt={copy.about.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {pillars.map((p) => (
          <div key={p.title} className="border border-[#E7E2DA] bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              {p.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
