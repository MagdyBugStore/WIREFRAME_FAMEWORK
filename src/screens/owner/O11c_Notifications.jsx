import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O11c_Notifications() {
  return (
    <Phone>
      <div className="content" style={{ paddingBottom: '70px' }}>
        <div
          style={{
            background: '#fff',
            padding: '14px 20px',
            borderBottom: '1px solid var(--g200)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{ fontSize: '18px', fontWeight: 700, color: 'var(--g800)' }}
          >
            الإشعارات
          </div>
          <div
            style={{
              fontFamily: 'var(--mono)',
              fontSize: '10px',
              color: 'var(--g500)',
              textDecoration: 'underline',
            }}
          >
            قراءة الكل
          </div>
        </div>

        <div className="notif-grp">اليوم</div>
        <div className="notif">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div className="notif-title">حجز جديد!</div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                color: 'var(--g600)',
                marginTop: '2px',
              }}
            >
              محمد سامي حجز 12:00 م — 150 ج
            </div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '8px',
                color: 'var(--g400)',
                marginTop: '4px',
              }}
            >
              منذ 10 دقائق
            </div>
            <div style={{ marginTop: '8px', display: 'flex', gap: '6px' }}>
              <div
                style={{
                  padding: '4px 10px',
                  background: 'var(--g700)',
                  borderRadius: '6px',
                  fontFamily: 'var(--mono)',
                  fontSize: '8px',
                  color: '#fff',
                }}
              >
                عرض التفاصيل
              </div>
            </div>
          </div>
        </div>

        <div className="notif">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div className="notif-title">حجز جديد!</div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                color: 'var(--g600)',
                marginTop: '2px',
              }}
            >
              أحمد علي حجز 6:00 م — 200 ج
            </div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '8px',
                color: 'var(--g400)',
                marginTop: '4px',
              }}
            >
              منذ 25 دقيقة
            </div>
          </div>
        </div>

        <div className="notif-grp">أمس</div>
        <div className="notif read">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div className="notif-title" style={{ color: 'var(--g600)' }}>
              تقييم جديد
            </div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                color: 'var(--g500)',
                marginTop: '2px',
              }}
            >
              خالد حسن قيّمك ⭐⭐⭐⭐⭐
            </div>
          </div>
        </div>

        <div className="notif read">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div className="notif-title" style={{ color: 'var(--g600)' }}>
              إلغاء حجز
            </div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                color: 'var(--g500)',
                marginTop: '2px',
              }}
            >
              تم إلغاء حجز الساعة 4:00 م
            </div>
          </div>
        </div>

        <div className="notif-grp">قبل كده</div>
        <div className="notif read">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div className="notif-title" style={{ color: 'var(--g600)' }}>
              تم تحويل الأرباح
            </div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                color: 'var(--g500)',
                marginTop: '2px',
              }}
            >
              تم تحويل 1,200 ج لحسابك
            </div>
          </div>
        </div>
        <div style={{ height: '20px' }}></div>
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
