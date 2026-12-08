import { X } from 'lucide-react';
import { RING_SIZE_GUIDE_ROWS } from '../data/catalog';
import type { Locale } from '../types/jewelry';

interface SizeGuideModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onSelectSize: (ni: number) => void;
}

export function SizeGuideModal({
  open,
  locale,
  onClose,
  onSelectSize,
}: SizeGuideModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div className="w-full max-w-lg border border-[#E7E2DA] bg-[#FAF9F7] p-6 shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E2DA] pb-4">
          <div>
            <h2 id="size-guide-title" className="font-display text-2xl font-semibold text-[#1C1917]">
              {locale === 'vi' ? 'Hướng Dẫn Đo Ni Tay Chuẩn' : 'Precision Ring Size Guide'}
            </h2>
            <p className="mt-1 text-xs text-[#57534E]">
              {locale === 'vi'
                ? 'Đo chu vi ngón tay bằng dải giấy mỏng vào cuối ngày để chọn ni chuẩn.'
                : 'Measure finger circumference in millimeters in the evening for accuracy.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'vi' ? 'Đóng hướng dẫn đo size' : 'Close size guide'}
            className="rounded-sm p-1.5 text-[#57534E] hover:bg-[#EFECE6] hover:text-[#1C1917]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E2DA] text-[#78716C]">
                <th className="py-2 font-medium">{locale === 'vi' ? 'Ni tay VN' : 'VN Size'}</th>
                <th className="py-2 font-medium">{locale === 'vi' ? 'Đường kính lòng (mm)' : 'Inner Diameter (mm)'}</th>
                <th className="py-2 font-medium">{locale === 'vi' ? 'Chu vi ngón (mm)' : 'Circumference (mm)'}</th>
                <th className="py-2 text-right font-medium">{locale === 'vi' ? 'Chọn nhanh' : 'Select'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE5] tabular-nums">
              {RING_SIZE_GUIDE_ROWS.map((row) => (
                <tr key={row.ni}>
                  <td className="py-2.5 font-semibold text-[#1C1917]">Ni {row.ni}</td>
                  <td className="py-2.5 text-[#57534E]">{row.diameterMm} mm</td>
                  <td className="py-2.5 text-[#57534E]">{row.circumferenceMm} mm</td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSize(row.ni);
                        onClose();
                      }}
                      className="rounded-sm border border-[#D6CFC5] px-2.5 py-1 text-[11px] font-medium text-[#1C1917] hover:border-[#9A7442] hover:text-[#7F5E33]"
                    >
                      {locale === 'vi' ? `Chọn Ni ${row.ni}` : `Use ${row.ni}`}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#57534E]">
          {locale === 'vi'
            ? 'Mẹo từ nghệ nhân OTDQ: Nếu kết quả nằm giữa 2 mức, hãy chọn ni lớn hơn 1 bậc đối với nhẫn bản rộng trên 4mm.'
            : 'Atelier tip: If between two sizes, choose one size up for wide bands over 4mm.'}
        </p>
      </div>
    </div>
  );
}
