import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S23_Ticket() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">عرض التذكرة</div>
        <div className="w-[32px]"></div>
      </div>

      <div className="content bg-[var(--g100)]">
        <div className="pt-[14px] px-[20px]">
          <div className="bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px] flex flex-col items-center">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[.07em] mb-[10px]" style={{ fontFamily: 'var(--mono)' }}>
              ML-4829
            </div>
            <div className="w-[220px] h-[220px] bg-[var(--g100)] border border-[var(--g200)] rounded-[14px] flex items-center justify-center text-[10px] text-[var(--g500)]" style={{ fontFamily: 'var(--mono)' }}>
              [QR Code]
            </div>
            <div className="text-[10px] text-[var(--g500)] mt-[12px]" style={{ fontFamily: 'var(--mono)' }}>
              اعرض الكود عند بوابة الملعب
            </div>
          </div>
        </div>

        <div className="sumcard mt-[14px] mx-[20px]">
          <div className="sumrow"><div className="sumkey">الملعب</div><div className="sumval">ملعب النجوم</div></div>
          <div className="sumrow"><div className="sumkey">العنوان</div><div className="sumval">مدينة نصر، القاهرة</div></div>
          <div className="sumrow"><div className="sumkey">نظام اللعب</div><div className="sumval">5×5</div></div>
          <div className="sumrow"><div className="sumkey">التاريخ</div><div className="sumval">الجمعة، 6 مارس 2026</div></div>
          <div className="sumrow" style={{ borderBottom: 'none' }}><div className="sumkey">الوقت</div><div className="sumval">12:00 م — 1:00 م</div></div>
        </div>
      </div>

      <div className="sticky">
        <div className="btn-cta block text-center">حفظ التذكرة</div>
      </div>
    </Phone>
  );
}
