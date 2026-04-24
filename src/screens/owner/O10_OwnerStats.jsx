import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

export default function O10_OwnerStats() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الإحصائيات</div>
        <div style={{ width: '32px' }}></div>
      </div>
      <div className="content">
        {/* Period selector */}
        <div style={{ background: '#fff', padding: '10px 20px', borderBottom: '1px solid var(--g200)' }}>
          <div className="chips">
            <div className="chip on">هذا الشهر</div>
            <div className="chip">الأسبوع</div>
            <div className="chip">آخر 3 شهور</div>
          </div>
        </div>

        <div className="ostats">
          <div className="ostat">
            <div className="ostat-lbl">إجمالي الحجوزات</div>
            <div className="ostat-val">48</div>
            <div className="ostat-ch">▲ +12% هذا الشهر</div>
          </div>
          <div className="ostat">
            <div className="ostat-lbl">الأرباح</div>
            <div className="ostat-val">7,200</div>
            <div className="ostat-ch">▲ +8% هذا الشهر</div>
          </div>
          <div className="ostat">
            <div className="ostat-lbl">نسبة الإشغال</div>
            <div className="ostat-val">72%</div>
            <div className="ostat-ch">▲ +5%</div>
          </div>
          <div className="ostat">
            <div className="ostat-lbl">متوسط التقييم</div>
            <div className="ostat-val">4.8</div>
            <div className="ostat-ch">47 تقييم</div>
          </div>
        </div>

        {/* Revenue chart */}
        <div className="bchart">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g600)', fontWeight: 600 }}>الإيرادات اليومية</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g400)' }}>مارس 2026</div>
          </div>
          <div className="bchart-inner">
            {[40, 60, 35, 80, 55, 90, 70].map((h, i) => (
              <div key={i} className={`bar${i === 4 ? ' on' : ''}`} style={{ height: `${h}%` }}></div>
            ))}
          </div>
          <div className="bchart-labels">
            {['4', '5', '6', '7', '8', '9', '10'].map(d => (
              <div key={d} className="bchart-lbl">{d}</div>
            ))}
          </div>
        </div>

        <div className="sp-lg"></div>
      </div>
      <BottomNav activeIndex={0} variant="owner" />
    </Phone>
  );
}
