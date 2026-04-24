import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S22_EmptyStatesErrors() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">فارغ</div>
        <div className="w-[32px]"></div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-[40px] text-center">
        <div className="w-[80px] h-[80px] bg-[var(--g200)] rounded-full mb-[20px] flex items-center justify-center text-[var(--g400)] text-[32px]">
          !
        </div>
        <div className="text-[16px] font-bold mb-[8px]">
          لا توجد نتائج
        </div>
        <div className="text-[13px] text-[var(--g500)] leading-[1.5]">
          لم نتمكن من العثور على ما تبحث عنه. حاول تغيير معايير البحث.
        </div>
        <div className="btn-cta mt-[24px] w-auto py-[10px] px-[24px]">
          مسح الفلتر
        </div>
      </div>
    </Phone>
  );
}
