import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

const weekDays = [
  { day: 'أرب', num: 4 },
  { day: 'خمس', num: 5 },
  { day: 'جمع', num: 6 },
  { day: 'سبت', num: 7 },
  { day: 'أحد', num: 8, active: true },
  { day: 'اثن', num: 9 },
  { day: 'ثلا', num: 10 },
];

const timeSlots = [
  { time: '11:00 ص', name: 'محمد سامي', color: 'var(--g600)' },
  { time: '12:00 م', name: 'فارغ', color: 'var(--g200)', empty: true },
  { time: '1:00 م', name: 'أحمد علي', color: 'var(--g600)' },
];

export default function O08_OwnerCalendar() {
  return (
    <Phone>
      <div style={{ background: '#fff', padding: '14px 20px', borderBottom: '1px solid var(--g200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--g800)' }}>التقويم</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--g500)' }}>مارس 2026</div>
      </div>

      {/* Week strip */}
      <div style={{ padding: '10px 20px', background: '#fff', borderBottom: '1px solid var(--g200)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '5px' }}>
          {weekDays.map(d => (
            <div key={d.num} style={{ flex: 1, height: '48px', background: d.active ? 'var(--g800)' : 'var(--g100)', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '7px', color: d.active ? 'rgba(255,255,255,.6)' : 'var(--g400)' }}>{d.day}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', fontWeight: 700, color: d.active ? '#fff' : 'var(--g600)' }}>{d.num}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {timeSlots.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '46px', fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g400)', textAlign: 'center', paddingTop: '8px', flexShrink: 0 }}>{s.time}</div>
            <div style={{ flex: 1, background: s.empty ? 'var(--g100)' : 'var(--g200)', borderRadius: 'var(--rsm)', padding: '10px 12px', borderInlineEnd: `3px solid ${s.empty ? 'var(--g300)' : s.color}`, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
              {s.empty
                ? <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g400)' }}>متاح</div>
                : <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--g700)' }}>{s.name}</div>
              }
            </div>
          </div>
        ))}
      </div>

      <BottomNav activeIndex={1} variant="owner" />
    </Phone>
  );
}
