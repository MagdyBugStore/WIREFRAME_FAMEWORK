import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S16_CancelBooking() {
  return (
    <Phone>
      <div className="flex-1 bg-[rgba(0,0,0,0.5)] flex items-end">
        <div className="w-full bg-white rounded-t-[20px] px-[20px] pb-[32px]">
          {/* Handle */}
          <div className="w-[40px] h-[4px] bg-[var(--g300)] rounded-[2px] mt-[14px] mb-[20px] mx-auto"></div>

          <div className="text-[18px] font-bold mb-[8px] text-center text-[var(--g800)]">إلغاء الحجز</div>
          <div className="text-[13px] text-[var(--g500)] mb-[20px] text-center leading-[1.6]">
            هل أنت متأكد من رغبتك في إلغاء هذا الحجز؟
          </div>

          <div className="infonote mb-[20px]">
            <div className="font-semibold mb-[4px] text-[var(--g600)]">سياسة الإلغاء</div>
            إلغاء مجاني قبل 24 ساعة. خصم 50% إذا تم الإلغاء قبل 12 ساعة.
          </div>

          <div className="flex gap-[12px]">
            <div className="btn-ghost flex-1 text-center p-[12px]">تراجع</div>
            <div className="btn-danger flex-1 text-center p-[12px]">تأكيد الإلغاء</div>
          </div>
        </div>
      </div>
    </Phone>
  );
}
