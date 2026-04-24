import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S01_Splash() {
  return (
    <Phone showStatusBar={false}>
      <div className="flex-1 bg-[var(--g900)] flex flex-col items-center justify-center relative">
        <div className="text-[38px] font-extrabold text-white tracking-[-1.5px]" style={{ fontFamily: 'var(--sans)' }}>
          ملاعبنا
        </div>
        <div className="text-[11px] text-[var(--g500)] mt-[10px] tracking-[0.05em]" style={{ fontFamily: 'var(--mono)' }}>
          احجز ملعبك في دقيقة
        </div>

        {/* Progress bar anchored to bottom */}
        <div className="absolute bottom-[44px] left-[48px] right-[48px] h-[2px] bg-[var(--g700)] rounded-[1px]">
          <div className="w-[65%] h-full bg-[var(--g500)] rounded-[1px]"></div>
        </div>
      </div>
    </Phone>
  );
}
