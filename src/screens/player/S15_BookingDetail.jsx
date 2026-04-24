import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S15_BookingDetail() {
  return (
    <Phone>
      {/* Fixed: ref number sits below topnav title, no orphaned zone between header and card */}
      <div className="bg-white pt-[13px] px-[20px] pb-[10px] flex items-center justify-between border-b border-[var(--g200)]">
        <div className="tn-btn"></div>
        <div className="text-center">
          <div className="topnav-title leading-none">تفاصيل الحجز</div>
          <div className="text-[9px] text-[var(--g400)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>ML-4829</div>
        </div>
        
      </div>

      <div className="bg-[var(--g100)] flex-1 overflow-auto">
        {/* Field mini card */}
        <div className="mt-[14px] mx-[20px] bg-white border border-[var(--g200)] rounded-[var(--rmd)] flex gap-[12px] p-[13px] items-center">
          <div className="w-[56px] h-[56px] bg-[var(--g200)] rounded-[var(--rsm)] flex-shrink-0 flex items-center justify-center text-[7px] text-[var(--g400)] text-center" style={{ fontFamily: 'var(--mono)' }}>
            [Content<br />Image]
          </div>
          <div>
            <div className="text-[14px] font-semibold text-[var(--g800)] mb-[4px]">ملعب النجوم</div>
            <div className="tl h7 w55 m-0"></div>
          </div>
        </div>

        {/* Booking details */}
        <div className="sumcard mt-0">
          <div className="py-[9px] px-[14px] bg-[var(--g100)] border-b border-[var(--g200)] text-[9px] text-[var(--g400)] uppercase tracking-[.07em]" style={{ fontFamily: 'var(--mono)' }}>
            تفاصيل الحجز
          </div>
          <div className="sumrow"><div className="sumkey">التاريخ</div><div className="sumval">الجمعة، 6 مارس 2026</div></div>
          <div className="sumrow"><div className="sumkey">الوقت</div><div className="sumval">12:00 م — 1:00 م</div></div>
          <div className="sumrow"><div className="sumkey">طريقة الدفع</div><div className="sumval">بطاقة بنكية</div></div>
          <div className="sumrow" style={{ borderBottom: 'none' }}><div className="sumkey">الإجمالي</div><div className="sumval big">150 ج</div></div>
        </div>

        {/* Actions */}
        <div className="px-[20px] flex flex-col gap-[10px] mt-[14px]">
          <div className="btn-cta block text-center p-[13px]">عرض التذكرة (QR)</div>
          <div className="btn-danger block text-center p-[12px]">إلغاء الحجز</div>
        </div>
        <div className="h-[20px]"></div>
      </div>
    </Phone>
  );
}
