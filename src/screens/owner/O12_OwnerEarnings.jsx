import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O12_OwnerEarnings() {
  return (
    <Phone>
      <div className="content" style={{ paddingBottom: '70px' }}>
        <div className="topnav">
          <div className="tn-btn"></div>
          <div className="topnav-title">الأرباح</div>
          <div style={{ width: '32px' }}></div>
        </div>
        <div style={{ padding: '20px' }}>
          <div
            style={{
              background: 'var(--g800)',
              color: '#fff',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '8px' }}>
              الرصيد القابل للسحب
            </div>
            <div style={{ fontSize: '32px', fontWeight: 700 }}>2,450 ج.م</div>
            <div
              style={{
                marginTop: '16px',
                display: 'inline-block',
                padding: '8px 20px',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '20px',
                fontSize: '12px',
              }}
            >
              طلب سحب
            </div>
          </div>

          <div style={{ fontWeight: 600, marginBottom: '12px' }}>
            سجل المعاملات
          </div>

          <div
            style={{
              background: '#fff',
              borderBottom: '1px solid var(--g200)',
              padding: '12px 0',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '4px',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 600 }}>حجز #4829</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#10b981' }}>
                +150 ج
              </div>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--g500)' }}>
              6 مارس، 12:30 م
            </div>
          </div>

          <div
            style={{
              background: '#fff',
              borderBottom: '1px solid var(--g200)',
              padding: '12px 0',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '4px',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 600 }}>سحب رصيد</div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--g800)',
                }}
              >
                -1,000 ج
              </div>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--g500)' }}>
              4 مارس، 10:00 ص
            </div>
          </div>
        </div>
      </div>
      <div className="bnav">
        <div className="bni">
          <div className="bni-bar"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl">الرئيسية</div>
        </div>
        <div className="bni">
          <div className="bni-bar"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl">التقويم</div>
        </div>
        <div className="bni">
          <div className="bni-bar"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl">الحجوزات</div>
        </div>
        <div className="bni on">
          <div className="bni-bar on"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl on">الإعدادات</div>
        </div>
      </div>
    </Phone>
  );
}
