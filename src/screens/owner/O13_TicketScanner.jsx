import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

export default function O13_TicketScanner() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">مسح التذكرة</div>
        <div className="w-[32px]"></div>
      </div>

      <div className="content bg-[var(--g100)]">
        <div className="pt-[14px] px-[20px]">
          <div className="bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[.07em] mb-[10px]" style={{ fontFamily: 'var(--mono)' }}>
              QR Scanner
            </div>
            <div className="w-full aspect-square bg-[var(--g100)] border border-[var(--g200)] rounded-[14px] flex items-center justify-center text-[10px] text-[var(--g500)]" style={{ fontFamily: 'var(--mono)' }}>
              [Camera Preview]
            </div>
            <div className="text-[10px] text-[var(--g500)] mt-[10px]" style={{ fontFamily: 'var(--mono)' }}>
              وجّه الكاميرا نحو كود QR للتحقق من الحجز
            </div>
          </div>
        </div>

        <div className="mt-[14px] px-[20px]">
          <div className="bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="inp-lbl">بديل يدوي</div>
            <div className="inp-field flex items-center justify-between">
              <span style={{ fontFamily: 'var(--mono)' }}>ML-4829</span>
              <div className="text-[10px] text-[var(--g600)] underline" style={{ fontFamily: 'var(--mono)' }}>تحقق</div>
            </div>
          </div>
        </div>

        <div className="sumcard mt-[14px] mx-[20px]">
          <div className="py-[9px] px-[14px] bg-[var(--g100)] border-b border-[var(--g200)] flex items-center justify-between">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[.07em]" style={{ fontFamily: 'var(--mono)' }}>
              نتيجة التحقق
            </div>
            <div className="badge confirmed">صالح</div>
          </div>
          <div className="sumrow"><div className="sumkey">الملعب</div><div className="sumval">ملعب النجوم</div></div>
          <div className="sumrow"><div className="sumkey">الوقت</div><div className="sumval">12:00 م — 1:00 م</div></div>
          <div className="sumrow" style={{ borderBottom: 'none' }}><div className="sumkey">العميل</div><div className="sumval">محمد سامي</div></div>
        </div>

        <div className="px-[20px] pb-[20px]">
          <div className="btn-cta block text-center">تأكيد الدخول</div>
        </div>
      </div>
      <BottomNav activeIndex={2} variant="owner" />
    </Phone>
  );
}
