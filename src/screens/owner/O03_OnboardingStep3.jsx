import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O03_OnboardingStep3() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الصور</div>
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
              background: 'var(--g300)',
              borderRadius: '2px',
            }}
          ></div>
        </div>

        <div
          style={{
            border: '2px dashed var(--g300)',
            borderRadius: '12px',
            height: '160px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--g500)',
            marginBottom: '20px',
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>+</div>
          <div style={{ fontSize: '12px' }}>أضف صور الملعب</div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '10px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'var(--g200)',
              borderRadius: '8px',
              flexShrink: 0,
            }}
          ></div>
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'var(--g200)',
              borderRadius: '8px',
              flexShrink: 0,
            }}
          ></div>
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'var(--g200)',
              borderRadius: '8px',
              flexShrink: 0,
            }}
          ></div>
        </div>

        <div className="btn-cta" style={{ marginTop: 'auto' }}>
          التالي
        </div>
      </div>
    </Phone>
  );
}
