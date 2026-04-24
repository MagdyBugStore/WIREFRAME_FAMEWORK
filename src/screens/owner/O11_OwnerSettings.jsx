import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O11_OwnerSettings() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الإعدادات</div>
        <div style={{ width: '32px' }}></div>
      </div>
      <div style={{ padding: '20px' }}>
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--g200)',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '16px',
              borderBottom: '1px solid var(--g100)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>تعديل بيانات الملعب</div>
            <div style={{ color: 'var(--g400)' }}>›</div>
          </div>
          <div
            style={{
              padding: '16px',
              borderBottom: '1px solid var(--g100)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>إدارة الصور</div>
            <div style={{ color: 'var(--g400)' }}>›</div>
          </div>
          <div
            style={{
              padding: '16px',
              borderBottom: '1px solid var(--g100)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>سياسة الإلغاء</div>
            <div style={{ color: 'var(--g400)' }}>›</div>
          </div>
          <div
            style={{
              padding: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>الموظفين والصلاحيات</div>
            <div style={{ color: 'var(--g400)' }}>›</div>
          </div>
        </div>

        <div
          style={{
            marginTop: '20px',
            background: '#fff',
            border: '1px solid var(--g200)',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{ padding: '16px', color: '#ef4444', textAlign: 'center' }}
          >
            تسجيل الخروج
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
