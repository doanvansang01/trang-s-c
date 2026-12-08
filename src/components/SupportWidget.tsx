import { useState } from 'react';
import { ChevronDown, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { Locale } from '../types/jewelry';

interface SupportWidgetProps {
  locale: Locale;
}

export function SupportWidget({ locale }: SupportWidgetProps) {
  const [open, setOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const copy = UI_COPY[locale];

  const faqs =
    locale === 'vi'
      ? [
          {
            q: 'Website có thanh toán online không?',
            a: 'Không. OTDQ chốt đơn và đối chiếu chứng thư GIA/IGI trực tiếp qua Zalo 0775 986 181 để đảm bảo an toàn và minh bạch tuyệt đối.',
          },
          {
            q: 'Thời gian đặt chế tác nhẫn cưới theo ni tay mất bao lâu?',
            a: 'Từ 5 đến 10 ngày làm việc kể từ khi chốt bản vẽ 3D. Trường hợp cần gấp cho ngày cầu hôn/cưới, vui lòng nhắn Zalo để được ưu tiên.',
          },
          {
            q: 'OTDQ có cả kim cương thiên nhiên và nuôi cấy CVD không?',
            a: 'Có. Bạn có thể chọn trực tiếp ngay trong bảng tính giá sản phẩm giữa GIA/IGI Natural và IGI Lab-Grown CVD.',
          },
          {
            q: 'Chính sách bảo hành & thu đổi ra sao?',
            a: 'Làm sạch siêu âm & chỉnh ni tay ±2 ni miễn phí trọn đời; hỗ trợ thu đổi, nâng cấp viên chủ minh bạch.',
          },
        ]
      : [
          {
            q: 'Does the website process online card payments?',
            a: 'No. OTDQ verifies GIA/IGI certificates live with you via Zalo 0775 986 181 before confirming your bespoke order.',
          },
          {
            q: 'How long does custom ring crafting take?',
            a: 'Typically 5–10 business days after 3D CAD approval. Rush delivery is available upon request via Zalo.',
          },
          {
            q: 'Do you carry both natural GIA and CVD lab-grown diamonds?',
            a: 'Yes. Switch seamlessly inside any product price calculator to compare Natural GIA/IGI and Lab-Grown CVD pricing.',
          },
          {
            q: 'What after-sales care is included?',
            a: 'Lifetime complimentary ultrasonic cleaning, ±2 ring size adjustments, and transparent diamond trade-in.',
          },
        ];

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open && (
        <div
          className="mb-3 w-[320px] border border-[#E7E2DA] bg-[#FAF9F7] shadow-xl sm:w-[360px]"
          role="dialog"
          aria-label={copy.support.title}
        >
          <div className="flex items-start justify-between gap-3 border-b border-[#E7E2DA] bg-[#1C1917] px-4 py-3.5 text-white">
            <div>
              <div className="font-display text-lg font-semibold">{copy.support.title}</div>
              <p className="text-[11px] text-[#D6CFC5]">{copy.support.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={locale === 'vi' ? 'Đóng hỗ trợ' : 'Close support'}
              className="rounded-sm p-1 text-[#D6CFC5] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5 p-4">
            <a
              href={BRAND_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between rounded-sm bg-[#1C1917] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#332E2A]"
            >
              <span>{copy.support.zaloAction}</span>
              <MessageCircle className="h-4 w-4 text-[#E6D3B3]" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={BRAND_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-sm border border-[#D6CFC5] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] hover:border-[#9A7442]"
              >
                {copy.support.messengerAction}
              </a>
              <a
                href={BRAND_INFO.phoneHref}
                className="flex items-center justify-center gap-1.5 rounded-sm border border-[#D6CFC5] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] hover:border-[#9A7442]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{locale === 'vi' ? 'Gọi ngay' : 'Call Now'}</span>
              </a>
            </div>

            <div className="border-t border-[#E7E2DA] pt-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                {copy.support.faqTitle}
              </div>
              <div className="mt-2 divide-y divide-[#E7E2DA]">
                {faqs.map((faq, idx) => {
                  const isExpanded = openFaqIdx === idx;
                  return (
                    <div key={faq.q} className="py-2">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isExpanded ? null : idx)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between gap-2 text-left text-xs font-medium text-[#1C1917]"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 text-[#78716C] transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#57534E]">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={copy.support.triggerLabel}
        className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#9A7442]/40 bg-[#1C1917] px-3.5 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#332E2A] sm:h-11 sm:px-4"
      >
        <MessageCircle className="h-4 w-4 text-[#E6D3B3]" />
        <span className="whitespace-nowrap">
          {copy.support.triggerLabel}
          <span className="hidden sm:inline"> · 0775 986 181</span>
        </span>
      </button>
    </div>
  );
}
