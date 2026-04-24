import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O01_OnboardingStep1() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">بيانات الملعب</div>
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
              background: 'var(--g300)',
              borderRadius: '2px',
            }}
          ></div>
          <div
            style={{
              flex: 1,
              height: '4px',
              background: 'var(--g300)',
              borderRadius: '2px',
            }}
          ></div>
          <div
            style={{
              flex: 1,
              height: '4px',
              background: 'var(--g300)',
              borderRadius: '2px',
            }}
          ></div>
        </div>

        <div className="inp-group">
          <div className="inp-lbl">اسم الملعب</div>
          <div className="inp-field"></div>
        </div>

        <div className="inp-group">
          <div className="inp-lbl">المدينة</div>
          <div className="inp-field"></div>
        </div>

        <div className="inp-group">
          <div className="inp-lbl">العنوان بالتفصيل</div>
          <div className="inp-field"></div>
        </div>

        <div className="btn-cta" style={{ marginTop: 'auto' }}>
          التالي
        </div>
      </div>
    </Phone>
  );
}
