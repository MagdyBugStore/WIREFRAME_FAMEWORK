import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O04_OnboardingStep4() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الجدول والسعر</div>
        <div style={{ width: '32px' }}></div>
      </div>
      <div className="content" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '30px' }}>
          <div
            style={{
              flex: 1,
              height: '4px',
              background: 'var(--g800)',
              borderRadius: '2px',
            }}
          ></div>
          <div
            style={{
              flex: 1,
              height: '4px',
              background: 'var(--g800)',
              borderRadius: '2px',
            }}
          ></div>
          <div
            style={{
              flex: 1,
              height: '4px',
              background: 'var(--g800)',
              borderRadius: '2px',
            }}
          ></div>
          <div
            style={{
              flex: 1,
              height: '4px',
              background: 'var(--g800)',
              borderRadius: '2px',
            }}
          ></div>
        </div>

        <div className="inp-group">
          <div className="inp-lbl">سعر الساعة (ج.م)</div>
          <div className="inp-field">150</div>
        </div>

        <div className="inp-group">
          <div className="inp-lbl">ساعات العمل</div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="inp-field" style={{ flex: 1 }}>
              08:00 ص
            </div>
            <div>إلى</div>
            <div className="inp-field" style={{ flex: 1 }}>
              02:00 ص
            </div>
          </div>
        </div>

        <div className="btn-cta" style={{ marginTop: 'auto' }}>
          إرسال للمراجعة
        </div>
      </div>
    </Phone>
  );
}
