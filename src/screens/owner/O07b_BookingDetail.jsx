import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

export default function O07b_BookingDetail() {
  return (
    <Phone>
      <div className="relative flex flex-col flex-1">
        <div className="bg-white pt-[13px] px-[20px] pb-[10px] flex items-center justify-between border-b border-[var(--g200)] flex-shrink-0">
          <div className="tn-btn"></div>
          <div className="text-center">
            <div className="topnav-title leading-none">تفاصيل الحجز</div>
            <div className="font-[var(--mono)] text-[9px] text-[var(--g400)] mt-[2px]">ML-4829</div>
          </div>
          
        </div>

        <div className="content">
          <div className="bg-white px-[20px] py-[16px] border-b border-[var(--g200)] flex flex-col items-center text-center gap-[10px]">
            <div className="av-md">[Avatar<br />لاعب]</div>
            <div className="flex flex-col items-center">
              <div className="text-[15px] font-semibold text-[var(--g800)]">محمد سامي</div>
              <div className="font-[var(--mono)] text-[9px] text-[var(--g400)] mt-[3px]">01x-xxxx-4829</div>
              <div className="flex gap-[3px] mt-[6px] items-center justify-center">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="star on"></div>)}
                <div className="font-[var(--mono)] text-[8px] text-[var(--g500)] ms-[4px]">4.9 (56 حجز)</div>
              </div>
            </div>
          </div>

          <div className="sumcard">
            <div className="px-[14px] py-[9px] bg-[var(--g100)] border-b border-[var(--g200)] font-[var(--mono)] text-[9px] text-[var(--g400)] uppercase tracking-[0.07em]">
              تفاصيل الحجز
            </div>
            <div className="sumrow"><div className="sumkey">التاريخ</div><div className="sumval">الأحد، 8 مارس 2026</div></div>
            <div className="sumrow"><div className="sumkey">الوقت</div><div className="sumval">12:00 م — 1:00 م</div></div>
            <div className="sumrow"><div className="sumkey">طريقة الدفع</div><div className="sumval">بطاقة بنكية</div></div>
            <div className="sumrow"><div className="sumkey">المبلغ</div><div className="sumval big">150 ج</div></div>
          </div>
        </div>

        <div className="border-t border-[var(--g200)] px-[20px] py-[14px] flex flex-col gap-[8px] flex-shrink-0">
          <div className="btn-cta block text-center">تأكيد الحضور</div>
          <div className="btn-danger block text-center">إلغاء الحجز</div>
        </div>

        <BottomNav activeIndex={2} variant="owner" />
      </div>
    </Phone>
  );
}
