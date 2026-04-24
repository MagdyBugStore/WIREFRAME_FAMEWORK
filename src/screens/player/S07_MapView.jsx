import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

export default function S07_MapView() {
  return (
    <Phone>
      <div className="content relative">
        {/* Map fills screen */}
        <div className="flex-1 bg-[var(--g200)] relative min-h-[400px]">

          {/* Floating search bar */}
          <div className="absolute top-[16px] left-[16px] right-[16px] z-10">
            <div className="bg-white rounded-[10px] py-[10px] px-[14px] flex items-center gap-[10px] shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
              <div className="search-circle"></div>
              <div className="flex-1 h-[10px] bg-[var(--g200)] rounded-[5px]"></div>
            </div>
          </div>

          {/* Map pins — price labels */}
          <div className="absolute top-[28%] left-[38%]">
            <div className="bg-[var(--g800)] text-white px-[10px] py-[5px] rounded-[12px] text-[10px] font-semibold whitespace-nowrap" style={{ fontFamily: 'var(--mono)' }}>
              150 ج
            </div>
            <div style={{ width: 0, height: 0, borderInlineStart: '5px solid transparent', borderInlineEnd: '5px solid transparent', borderTop: '5px solid var(--g800)', margin: '0 auto' }}></div>
          </div>

          <div className="absolute top-[50%] left-[62%]">
            <div className="bg-white text-[var(--g800)] px-[10px] py-[5px] rounded-[12px] text-[10px] font-semibold whitespace-nowrap shadow-[0_2px_8px_rgba(0,0,0,0.18)]" style={{ fontFamily: 'var(--mono)' }}>
              200 ج
            </div>
            <div style={{ width: 0, height: 0, borderInlineStart: '5px solid transparent', borderInlineEnd: '5px solid transparent', borderTop: '5px solid #fff', margin: '0 auto' }}></div>
          </div>

          <div className="absolute top-[40%] left-[22%]">
            <div className="bg-[var(--g700)] text-white px-[10px] py-[5px] rounded-[12px] text-[10px] font-semibold" style={{ fontFamily: 'var(--mono)' }}>
              120 ج
            </div>
            <div style={{ width: 0, height: 0, borderInlineStart: '5px solid transparent', borderInlineEnd: '5px solid transparent', borderTop: '5px solid var(--g700)', margin: '0 auto' }}></div>
          </div>

          {/* Selected field card — bottom sheet */}
          <div className="absolute bottom-[16px] left-[16px] right-[16px] bg-white rounded-[16px] p-[14px] flex gap-[12px] items-center shadow-[0_8px_24px_rgba(0,0,0,0.14)] border border-[var(--g200)]">
            <div className="w-[64px] h-[64px] bg-[var(--g300)] rounded-[10px] flex-shrink-0"></div>
            <div className="flex-1">
              <div className="font-semibold text-[14px] text-[var(--g800)] mb-[3px]">ملعب النجوم</div>
              <div className="text-[11px] text-[var(--g500)] mb-[6px]">مدينة نصر · 1.2 كم</div>
              <div className="text-[12px] font-semibold text-[var(--g700)]" style={{ fontFamily: 'var(--mono)' }}>150 ج/ساعة</div>
            </div>
            <div className="btn-cta flex-none py-[10px] px-[14px] text-[10px]">احجز</div>
          </div>
        </div>
      </div>
      <BottomNav activeIndex={1} variant="player" />
    </Phone>
  );
}
