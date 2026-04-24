import React from 'react';
import Phone from '../../components/ui/Phone';
import ProgressBar from '../../components/ui/ProgressBar';

// --- C01_CaptainLogin ---
export function C01_CaptainLogin() {
  return (
    <Phone>
      <div className="content" style={{ background: '#fff' }}>
        <div style={{ height: 220, background: 'var(--g900)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end', padding: '20px 24px', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -30, right: -30, width: 140, height: 140, background: 'var(--g800)', borderRadius: '50%', opacity: .6 }}></div>
          <div style={{ position: 'absolute', top: 20, right: 20, width: 80, height: 80, background: 'var(--g700)', borderRadius: '50%', opacity: .4 }}></div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 6, position: 'relative' }}>بوابة الكباتن</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -1, position: 'relative' }}>سجّل دخولك</div>
          <div style={{ fontSize: 12, color: 'var(--g400)', marginTop: 4, fontFamily: 'var(--mono)', position: 'relative' }}>وابدأ شغلك دلوقتي</div>
        </div>
        <div style={{ padding: '28px 24px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '14px 20px', borderRadius: 'var(--rmd)', border: '1.5px solid var(--g300)', background: '#fff' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>تسجيل الدخول بـ Google</span>
          </div>
          <div style={{ textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', lineHeight: 1.6 }}>
            بالمتابعة توافق على <span style={{ color: 'var(--g600)', textDecoration: 'underline' }}>شروط الكباتن</span> و<span style={{ color: 'var(--g600)', textDecoration: 'underline' }}>سياسة الخصوصية</span>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- C02_PersonalInfo ---
export function C02_PersonalInfo() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">بياناتك الشخصية</div>
        <div style={{ width: 32 }}></div>
      </div>
      <ProgressBar step={1} total={3} />
      <div className="content">
        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="infonote">أدخل بياناتك الشخصية الصحيحة — هيتم مراجعتها مع الوثائق الرسمية.</div>

          {/* Name row */}
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div className="inp-lbl">الاسم الأول</div>
              <div className="inp-field">محمد</div>
            </div>
            <div style={{ flex: 1 }}>
              <div className="inp-lbl">الاسم الأخير</div>
              <div className="inp-field">علي</div>
            </div>
          </div>

          <div>
            <div className="inp-lbl">رقم الموبايل</div>
            <div className="inp-field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--g500)', fontSize: 11 }}>+20</span>
              <div style={{ width: 1, height: 14, background: 'var(--g300)' }}></div>
              <span style={{ fontSize: 13, color: 'var(--g700)', fontFamily: 'var(--mono)' }}>01012345678</span>
            </div>
          </div>

          <div>
            <div className="inp-lbl">الرقم القومي</div>
            <div className="inp-field" style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>29901011234567</div>
          </div>

          <div>
            <div className="inp-lbl">تاريخ الميلاد</div>
            <div className="inp-field">1 يناير 1999</div>
          </div>

          <div>
            <div className="inp-lbl">العنوان</div>
            <div className="inp-field">مدينة نصر، القاهرة</div>
          </div>

          <div>
            <div className="inp-lbl">المحافظة</div>
            <div className="inp-field" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>القاهرة</span>
              <div className="chevron" style={{ marginLeft: 4 }}></div>
            </div>
          </div>

          <div style={{ height: 4 }}></div>
        </div>
      </div>
      <div className="sticky">
        <div className="btn-cta">التالي</div>
      </div>
    </Phone>
  );
}

// --- C03_VehicleInfo ---
const VEHICLE_TYPES = [
  { label: 'عربية', on: true },
  { label: 'موتوسيكل', on: false },
  { label: 'توكتوك', on: false },
  { label: 'بديل توكتوك', on: false },
];

export function C03_VehicleInfo() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">بيانات المركبة</div>
        <div style={{ width: 32 }}></div>
      </div>
      <ProgressBar step={2} total={3} />
      <div className="content">
        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Vehicle type selector */}
          <div>
            <div className="inp-lbl" style={{ marginBottom: 10 }}>نوع المركبة</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {VEHICLE_TYPES.map(t => (
                <div key={t.label} className={`tcard${t.on ? ' on' : ''}`} style={{ padding: '12px 10px' }}>
                  <div className="tcard-img" style={{ height: 32, marginBottom: 8 }}></div>
                  <div className="tcard-lbl" style={{ fontSize: 10 }}>{t.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="inp-lbl">الماركة</div>
            <div className="inp-field" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>هيونداي</span>
              <div className="chevron"></div>
            </div>
          </div>

          <div>
            <div className="inp-lbl">الموديل</div>
            <div className="inp-field" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>i10</span>
              <div className="chevron"></div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div className="inp-lbl">سنة الصنع</div>
              <div className="inp-field">2020</div>
            </div>
            <div style={{ flex: 1 }}>
              <div className="inp-lbl">اللون</div>
              <div className="inp-field">أبيض</div>
            </div>
          </div>

          <div>
            <div className="inp-lbl">رقم اللوحة</div>
            <div className="inp-field" style={{ fontFamily: 'var(--mono)', letterSpacing: '.06em' }}>أ · ب · ج · 1234</div>
          </div>

          <div>
            <div className="inp-lbl">عدد الركاب (بدون السواق)</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, background: 'var(--g100)', borderRadius: 8, border: '1.5px solid var(--g300)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 16, color: 'var(--g600)' }}>−</div>
              <div style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 20, fontWeight: 600, color: 'var(--g800)' }}>4</div>
              <div style={{ width: 36, height: 36, background: 'var(--g700)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 16, color: '#fff' }}>+</div>
            </div>
          </div>

          <div style={{ height: 4 }}></div>
        </div>
      </div>
      <div className="sticky">
        <div className="btn-ghost">رجوع</div>
        <div className="btn-cta">التالي</div>
      </div>
    </Phone>
  );
}

// --- C04_DocumentUpload ---
const DOCS = [
  { label: 'بطاقة الرقم القومي', sub: 'الوجهين', uploaded: true },
  { label: 'رخصة السيارة', sub: 'سارية المفعول', uploaded: true },
  { label: 'رخصة القيادة الشخصية', sub: 'سارية المفعول', uploaded: false },
  { label: 'توكيل السيارة', sub: 'إن وجد — اختياري', uploaded: false, optional: true },
];

export function C04_DocumentUpload() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">رفع الوثائق</div>
        <div style={{ width: 32 }}></div>
      </div>
      <ProgressBar step={3} total={3} />
      <div className="content">
        <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="infonote">ارفع صور واضحة للوثائق المطلوبة. الصورة لازم تكون مقروءة وغير منتهية الصلاحية.</div>

          {DOCS.map((doc, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 'var(--rmd)', border: `1.5px solid ${doc.uploaded ? 'var(--g500)' : 'var(--g200)'}`, overflow: 'hidden' }}>
              <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* Status icon */}
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: doc.uploaded ? 'var(--g700)' : 'var(--g100)', border: `1.5px solid ${doc.uploaded ? 'var(--g600)' : 'var(--g300)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {doc.uploaded
                    ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--g400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  }
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)', marginBottom: 2 }}>
                    {doc.label}
                    {doc.optional && <span style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', marginRight: 6 }}>اختياري</span>}
                  </div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: doc.uploaded ? 'var(--g600)' : 'var(--g400)' }}>
                    {doc.uploaded ? 'تم الرفع بنجاح' : doc.sub}
                  </div>
                </div>
                {!doc.uploaded && (
                  <div style={{ padding: '6px 12px', background: 'var(--g800)', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 9, color: '#fff', flexShrink: 0 }}>رفع</div>
                )}
              </div>
              {/* Upload zone for not-uploaded docs */}
              {!doc.uploaded && (
                <div style={{ margin: '0 14px 12px', border: '1.5px dashed var(--g300)', borderRadius: 'var(--rsm)', padding: '16px 14px', textAlign: 'center', background: 'var(--g100)' }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)' }}>اضغط لاختيار صورة أو PDF</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', marginTop: 3 }}>JPG, PNG, PDF — حتى 10MB</div>
                </div>
              )}
            </div>
          ))}
          <div style={{ height: 8 }}></div>
        </div>
      </div>
      <div className="sticky">
        <div className="btn-ghost">رجوع</div>
        <div className="btn-cta">إرسال للمراجعة</div>
      </div>
    </Phone>
  );
}

// --- C05_PendingReview ---
export function C05_PendingReview() {
  return (
    <Phone>
      <div className="content">
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', textAlign: 'center', minHeight: 500 }}>
          {/* Clock icon */}
          <div style={{ width: 88, height: 88, background: 'var(--g200)', borderRadius: '50%', border: '3px solid var(--g400)', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 44, height: 44, background: 'var(--g400)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--g800)', marginBottom: 10 }}>طلبك قيد المراجعة</div>
          <div style={{ fontSize: 13, color: 'var(--g500)', lineHeight: 1.7, marginBottom: 28 }}>
            تم استلام بياناتك ووثائقك. فريقنا بيراجعهم دلوقتي وهيتواصل معاك خلال 24-48 ساعة.
          </div>
          {/* Status steps */}
          <div style={{ width: '100%', background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', overflow: 'hidden', marginBottom: 20, textAlign: 'right' }}>
            {[['تم استلام الطلب', true], ['مراجعة الوثائق', true], ['موافقة الأدمن', false], ['تفعيل الحساب', false]].map(([step, done], i) => (
              <div key={i} style={{ padding: '10px 14px', borderBottom: i < 3 ? '1px solid var(--g100)' : 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: done ? 'var(--g700)' : 'var(--g200)', border: done ? 'none' : '1.5px solid var(--g300)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {done && <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
                <div style={{ fontSize: 12, color: done ? 'var(--g700)' : 'var(--g400)', fontWeight: done ? 600 : 400 }}>{step}</div>
              </div>
            ))}
          </div>
          <div className="infonote" style={{ width: '100%', textAlign: 'right' }}>
            مش قادر تعمل رحلات لحد ما يتم الموافقة على حسابك.
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- C06_DriverHome ---
export function C06_DriverHome() {
  return (
    <Phone>
      <div style={{ flex: 1, position: 'relative', background: 'var(--g300)', overflow: 'hidden' }}>
        <div className="map-grid" style={{ opacity: 0.45 }}></div>
        <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: 10, background: 'var(--g400)', opacity: .4 }}></div>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 10, background: 'var(--g400)', opacity: .4 }}></div>

        {/* My car position */}
        <div style={{ position: 'absolute', top: '45%', left: '45%', transform: 'translate(-50%,-50%)' }}>
          <div style={{ background: 'var(--g800)', borderRadius: 12, padding: '6px 10px', border: '3px solid #fff', boxShadow: '0 4px 16px rgba(0,0,0,.25)' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: '#fff', fontWeight: 600 }}>أنا هنا</div>
          </div>
          <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '6px solid var(--g800)', margin: '0 auto' }}></div>
        </div>

        {/* Top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(255,255,255,.95)', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--g200)' }}>
          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginBottom: 2 }}>مرحباً</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--g800)' }}>محمد أحمد</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g600)' }}>متاح</div>
            <div className="toggle"><div className="toggle-knob"></div></div>
          </div>
        </div>

        {/* Stats card */}
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, background: '#fff', borderRadius: 16, padding: 16, border: '1px solid var(--g200)', boxShadow: '0 8px 24px rgba(0,0,0,.12)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            {[['7', 'رحلات اليوم'], ['35 ج', 'متوسط/رحلة'], ['4.9', 'تقييمي']].map(([val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, color: 'var(--g800)' }}>{val}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', marginTop: 2 }}>{lbl}</div>
              </div>
            ))}
          </div>
          <div style={{ background: 'var(--g100)', borderRadius: 10, padding: '10px 14px', border: '1px solid var(--g200)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', textTransform: 'uppercase', marginBottom: 3 }}>أرباح اليوم</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 22, fontWeight: 700, color: 'var(--g800)' }}>245 ج</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g600)', textDecoration: 'underline' }}>التفاصيل</div>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- C07_IncomingRequest ---
export function C07_IncomingRequest() {
  return (
    <Phone>
      <div style={{ flex: 1, position: 'relative', background: 'var(--g300)', overflow: 'hidden' }}>
        <div className="map-grid" style={{ opacity: 0.35 }}></div>
        {/* Route preview */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <line x1="140" y1="320" x2="240" y2="200" stroke="var(--g700)" strokeWidth="2.5" strokeDasharray="8 5" />
        </svg>
        {/* Pickup pin */}
        <div style={{ position: 'absolute', top: '58%', left: '34%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ background: 'var(--g800)', borderRadius: 8, padding: '4px 8px', border: '2px solid #fff' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: '#fff' }}>ركوب</div>
          </div>
          <div style={{ width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: '5px solid var(--g800)' }}></div>
        </div>
        {/* Dropoff pin */}
        <div style={{ position: 'absolute', top: '32%', left: '58%', width: 14, height: 14, background: 'var(--g600)', borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', border: '2px solid #fff' }}></div>

        {/* Incoming request sheet */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#fff', borderRadius: '20px 20px 0 0', padding: '12px 0 28px' }}>
          <div style={{ width: 36, height: 4, background: 'var(--g300)', borderRadius: 2, margin: '0 auto 14px' }}></div>

          {/* Header */}
          <div style={{ padding: '0 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--g100)' }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', marginBottom: 4 }}>طلب رحلة جديد!</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--g800)' }}>أحمد سامي</div>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 22, fontWeight: 700, color: 'var(--g800)' }}>35 ج</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g500)', marginTop: 2 }}>تقديري</div>
            </div>
          </div>

          {/* Trip details */}
          <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--g700)', marginTop: 4, flexShrink: 0 }}></div>
              <div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', textTransform: 'uppercase', marginBottom: 2 }}>نقطة الركوب</div>
                <div style={{ fontSize: 12, color: 'var(--g700)', fontWeight: 500 }}>شارع عباس العقاد، مدينة نصر</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginTop: 1 }}>800 م منك · ~3 دقايق</div>
              </div>
            </div>
            <div style={{ width: 1, height: 14, background: 'var(--g300)', marginRight: 3, marginLeft: 3 }}></div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 8, height: 8, background: 'var(--g500)', borderRadius: 2, marginTop: 4, flexShrink: 0 }}></div>
              <div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', textTransform: 'uppercase', marginBottom: 2 }}>الوجهة</div>
                <div style={{ fontSize: 12, color: 'var(--g700)', fontWeight: 500 }}>ميدان التحرير، القاهرة</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginTop: 1 }}>7.2 كم · ~18 دقيقة</div>
              </div>
            </div>
          </div>

          {/* Timer */}
          <div style={{ margin: '0 20px 14px', background: 'var(--g100)', borderRadius: 'var(--rsm)', padding: '8px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--g200)' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>الوقت المتبقي للرد</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 700, color: 'var(--g800)' }}>00:18</div>
          </div>

          {/* CTA buttons */}
          <div style={{ padding: '0 20px', display: 'flex', gap: 10 }}>
            <div className="btn-ghost" style={{ flex: 1, textAlign: 'center', padding: '13px 10px' }}>رفض</div>
            <div className="btn-cta" style={{ flex: 2, textAlign: 'center' }}>قبول الرحلة</div>
          </div>
        </div>
      </div>
    </Phone>
  );
}
