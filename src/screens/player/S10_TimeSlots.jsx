import React from 'react';
import Phone from '../../components/ui/Phone';

const dates = [
  { label: 'السبت', num: '7' },
  { label: 'الأحد', num: '8', active: true },
  { label: 'الاثنين', num: '9' },
  { label: 'الثلاثاء', num: '10' },
  { label: 'الأربعاء', num: '11' },
];

export default function S10_TimeSlots() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">اختار الموعد</div>
        <div className="w-[32px]"></div>
      </div>

      <div className="content">
        {/* Date selector — was missing */}
        <div className="bg-white px-[20px] py-[14px] border-b border-[var(--g200)] flex-shrink-0">
          <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[10px]" style={{ fontFamily: 'var(--mono)' }}>
            اختار التاريخ
          </div>
          <div className="flex gap-[8px]">
            {dates.map((d) => (
              <div
                key={d.num}
                className={`flex-1 py-[8px] px-[4px] rounded-[10px] text-center border-[1.5px] ${d.active ? 'bg-[var(--g800)] border-[var(--g800)]' : 'bg-[var(--g100)] border-[var(--g200)]'}`}
              >
                <div className={`text-[7px] mb-[3px] ${d.active ? 'text-white/60' : 'text-[var(--g400)]'}`} style={{ fontFamily: 'var(--mono)' }}>{d.label}</div>
                <div className={`text-[13px] font-bold ${d.active ? 'text-white' : 'text-[var(--g600)]'}`} style={{ fontFamily: 'var(--mono)' }}>{d.num}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Morning slots */}
        <div className="pt-[14px] px-[20px] pb-[6px]">
          <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[10px]" style={{ fontFamily: 'var(--mono)' }}>
            الصباح
          </div>
          <div className="slotgrid">
            <div className="slot booked">08:00 ص — 09:00 ص</div>
            <div className="slot booked">09:00 ص — 10:00 ص</div>
            <div className="slot">10:00 ص — 11:00 ص</div>
            <div className="slot">11:00 ص — 12:00 م</div>
            <div className="slot on">12:00 م — 01:00 م</div>
            <div className="slot">01:00 م — 02:00 م</div>
          </div>
        </div>

        {/* Evening slots */}
        <div className="pt-[10px] px-[20px] pb-[6px]">
          <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[10px]" style={{ fontFamily: 'var(--mono)' }}>
            المساء
          </div>
          <div className="slotgrid">
            <div className="slot peak">06:00 م — 07:00 م</div>
            <div className="slot booked">07:00 م — 08:00 م</div>
            <div className="slot peak">08:00 م — 09:00 م</div>
            <div className="slot peak">09:00 م — 10:00 م</div>
            <div className="slot disabled">10:00 م — 11:00 م</div>
            <div className="slot disabled">11:00 م — 12:00 ص</div>
          </div>
        </div>

        {/* Legend removed for simpler UI */}
      </div>

      <div className="sticky">
        <div>
          <div className="sp-lbl">الإجمالي</div>
          <div className="sp-val">150 ج</div>
        </div>
        <div className="btn-cta">تأكيد الموعد</div>
      </div>
    </Phone>
  );
}
