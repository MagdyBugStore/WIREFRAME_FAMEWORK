import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O05_OnboardingSuccess() {
  return (
    <Phone>
      <div className="content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 28px', textAlign: 'center' }}>
        <div className="success-circle" style={{ marginBottom: '24px' }}>
          <div className="success-inner">✓</div>
        </div>
        <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--g800)', marginBottom: '8px' }}>
          تم إرسال ملعبك للمراجعة!
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--g500)', lineHeight: 1.7, marginBottom: '32px' }}>
          سيتم مراجعة بيانات ملعبك خلال 24-48 ساعة.<br />
          ستصلك رسالة تأكيد على هاتفك بعد الموافقة.
        </div>

        <div className="sumcard" style={{ width: '100%', margin: '0 0 28px' }}>
          <div className="sumrow"><div className="sumkey">الملعب</div><div className="sumval">ملعب النجوم</div></div>
          <div className="sumrow"><div className="sumkey">المدينة</div><div className="sumval">القاهرة</div></div>
          <div className="sumrow" style={{ borderBottom: 'none' }}><div className="sumkey">الحالة</div><div className="sumval"><span className="badge pending">تحت المراجعة</span></div></div>
        </div>

      </div>
      <div className="sticky">
        <div className="btn-cta block text-center w-full">الذهاب للوحة التحكم</div>
      </div>
    </Phone>
  );
}
