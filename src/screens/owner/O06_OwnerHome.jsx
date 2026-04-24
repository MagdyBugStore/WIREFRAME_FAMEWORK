import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

const bookings = [
  { name: 'محمد سامي', time: '12:00 م — 1:00 م', amount: '150 ج' },
  { name: 'أحمد علي', time: '3:00 م — 4:00 م', amount: '150 ج' },
  { name: 'خالد حسن', time: '10:00 م — 11:00 م', amount: '200 ج' },
];

export default function O06_OwnerHome() {
  return (
    <Phone>
      <div className="content" style={{ paddingBottom: '0' }}>
        {/* Header */}
        <div style={{ background: '#fff', padding: '15px 20px 13px', borderBottom: '1px solid var(--g200)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--g400)', fontFamily: 'var(--mono)' }}>الأحد، 8 مارس 2026</div>
            <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--g800)' }}>ملعب النجوم</div>
          </div>
          <div className="av-sm">[Profile<br />Image]</div>
        </div>

        {/* Stats — already a 2×2 grid in CSS .ostats */}
        <div className="ostats">
          <div className="ostat">
            <div className="ostat-lbl">إيرادات اليوم</div>
            <div className="ostat-val">750</div>
            <div className="ostat-ch">▲ +12% عن أمس</div>
          </div>
          <div className="ostat">
            <div className="ostat-lbl">حجوزات اليوم</div>
            <div className="ostat-val">5</div>
            <div className="ostat-ch">2 قادمة</div>
          </div>
          <div className="ostat">
            <div className="ostat-lbl">إيرادات الشهر</div>
            <div className="ostat-val">14.2K</div>
            <div className="ostat-ch">▲ +8% عن الماضي</div>
          </div>
          <div className="ostat">
            <div className="ostat-lbl">متوسط التقييم</div>
            <div className="ostat-val">4.8</div>
            <div className="ostat-ch">47 تقييم</div>
          </div>
        </div>

        {/* Section header — fixed: added top padding so it's not flush against stats */}
        <div style={{ padding: '16px 20px 10px', fontSize: '14px', fontWeight: 600, color: 'var(--g800)' }}>
          حجوزات اليوم
        </div>

        {/* Booking items — consistent row pattern */}
        {bookings.map((b, i) => (
          <div key={i} style={{ margin: '0 20px 8px', background: '#fff', border: '1px solid var(--g200)', borderRadius: 'var(--rmd)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="av-sm"></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--g800)' }}>{b.name}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)', marginTop: '2px' }}>{b.time}</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--g600)' }}>{b.amount}</div>
            
          </div>
        ))}

        <div className="sp-lg"></div>
      </div>
      <BottomNav activeIndex={0} variant="owner" />
    </Phone>
  );
}
