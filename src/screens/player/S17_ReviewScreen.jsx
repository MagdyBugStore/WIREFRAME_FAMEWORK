import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S17_ReviewScreen() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">تقييم الملعب</div>
        <div className="w-[32px]"></div>
      </div>
      <div className="content">
        <div className="pt-[28px] px-[24px] text-center">
          {/* Field identity */}
          <div className="w-[64px] h-[64px] bg-[var(--g200)] rounded-[10px] mx-auto mb-[12px] flex items-center justify-center text-[7px] text-[var(--g400)] text-center" style={{ fontFamily: 'var(--mono)' }}>
            [Content<br />Image]
          </div>
          <div className="text-[16px] font-bold text-[var(--g800)] mb-[4px]">ملعب النجوم</div>
          <div className="text-[10px] text-[var(--g500)] mb-[28px]" style={{ fontFamily: 'var(--mono)' }}>الأحد، 8 مارس — 12:00 م</div>

          {/* Star rating */}
          <div className="mb-[8px] text-[9px] text-[var(--g400)] uppercase tracking-[0.08em]" style={{ fontFamily: 'var(--mono)' }}>
            كيف كانت تجربتك؟
          </div>
          <div className="flex justify-center gap-[10px] mb-[28px]">
            {[1,2,3,4,5].map(i => (
              <div key={i} className={`text-[34px] leading-none ${i <= 4 ? 'text-[var(--g700)]' : 'text-[var(--g300)]'}`}>★</div>
            ))}
          </div>

          {/* Comment */}
          <div className="text-start mb-[20px]">
            <div className="inp-lbl">تعليقك (اختياري)</div>
            <div className="h-[100px] border-[1.5px] border-[var(--g300)] rounded-[var(--rsm)] p-[12px] bg-white flex items-start">
              <div className="tl w70 h7 m-0"></div>
            </div>
          </div>

          <div className="btn-cta block text-center">إرسال التقييم</div>
        </div>
      </div>
    </Phone>
  );
}
