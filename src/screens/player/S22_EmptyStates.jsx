import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S22_EmptyStates() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">لا توجد نتائج</div>
        <div className="w-[32px]"></div>
      </div>
      <div className="content flex flex-col items-center justify-center pt-[40px] px-[32px] pb-[40px] text-center">
        <div className="w-[80px] h-[80px] bg-[var(--g200)] rounded-full mb-[20px] flex items-center justify-center text-[var(--g500)] text-[32px]">
          ○
        </div>
        <div className="text-[17px] font-bold text-[var(--g800)] mb-[8px]">لا توجد نتائج</div>
        <div className="text-[13px] text-[var(--g500)] leading-[1.6] mb-[24px]">
          لم نتمكن من العثور على ما تبحث عنه. حاول تغيير معايير البحث.
        </div>
        <div className="btn-cta w-auto py-[11px] px-[28px]" style={{ flex: 'none' }}>مسح الفلتر</div>
      </div>
    </Phone>
  );
}
