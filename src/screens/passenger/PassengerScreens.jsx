import React from 'react';
import Phone from '../../components/ui/Phone';

// --- P01_PassengerLogin ---
export function P01_PassengerLogin() {
  return (
    <Phone>
      <div className="content" style={{ background: '#fff' }}>
        <div style={{ height: 220, background: 'var(--g800)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end', padding: '20px 24px', flexShrink: 0 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 6 }}>تطبيق وصّلني</div>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#fff', letterSpacing: -1 }}>أهلاً</div>
          <div style={{ fontSize: 13, color: 'var(--g400)', marginTop: 4, fontFamily: 'var(--mono)' }}>سجل دخولك للمتابعة</div>
        </div>
        <div style={{ padding: '28px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '13px 20px', borderRadius: 'var(--rmd)', border: '1.5px solid var(--g300)', background: '#fff' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)' }}>تسجيل الدخول بـ Google</span>
          </div>
          <div style={{ textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginTop: 4, lineHeight: 1.6 }}>
            بالمتابعة توافق على <span style={{ color: 'var(--g600)', textDecoration: 'underline' }}>الشروط والأحكام</span> و<span style={{ color: 'var(--g600)', textDecoration: 'underline' }}>سياسة الخصوصية</span>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- P02_HomeMap ---
const CAR_MARKERS = [
  { top: '28%', left: '38%', status: 'متاح', label: 'عربية' },
  { top: '45%', left: '62%', status: 'مشغول', label: 'توكتوك' },
  { top: '38%', left: '20%', status: 'متاح', label: 'عربية' },
  { top: '55%', left: '48%', status: 'بيوصل', label: 'موتو' },
];

export function P02_HomeMap() {
  return (
    <Phone>
      <div style={{ flex: 1, position: 'relative', background: 'var(--g300)', overflow: 'hidden' }}>
        {/* Map bg grid */}
        <div className="map-grid" style={{ opacity: 0.5 }}></div>
        {/* Road lines */}
        <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: 10, background: 'var(--g400)', opacity: .4 }}></div>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '45%', width: 10, background: 'var(--g400)', opacity: .4 }}></div>

        {/* Floating search bar */}
        <div style={{ position: 'absolute', top: 16, left: 16, right: 16, zIndex: 10 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 4px 16px rgba(0,0,0,.12)', border: '1px solid var(--g200)' }}>
            <div className="search-circle"></div>
            <div style={{ flex: 1, height: 10, background: 'var(--g200)', borderRadius: 5 }}></div>
            <div style={{ width: 28, height: 28, background: 'var(--g100)', borderRadius: 8, border: '1px solid var(--g200)', flexShrink: 0 }}></div>
          </div>
        </div>

        {/* Vehicle markers */}
        {CAR_MARKERS.map((m, i) => (
          <div key={i} style={{ position: 'absolute', top: m.top, left: m.left, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ background: m.status === 'متاح' ? 'var(--g800)' : m.status === 'بيوصل' ? 'var(--g600)' : 'var(--g400)', borderRadius: 10, padding: '5px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,.2)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 7, color: '#fff', fontWeight: 600 }}>{m.label}</div>
            </div>
            <div style={{ width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: `4px solid ${m.status === 'متاح' ? 'var(--g800)' : m.status === 'بيوصل' ? 'var(--g600)' : 'var(--g400)'}` }}></div>
            <div style={{ marginTop: 2, background: 'rgba(255,255,255,.9)', borderRadius: 4, padding: '2px 5px', fontFamily: 'var(--mono)', fontSize: 7, color: m.status === 'متاح' ? 'var(--g700)' : 'var(--g500)', border: '1px solid var(--g300)' }}>{m.status}</div>
          </div>
        ))}

        {/* My location dot */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}>
          <div style={{ width: 14, height: 14, background: 'var(--g800)', borderRadius: '50%', border: '3px solid #fff', boxShadow: '0 0 0 6px rgba(42,42,40,.15)' }}></div>
        </div>

        {/* Legend */}
        <div style={{ position: 'absolute', top: 76, right: 16, background: 'rgba(255,255,255,.92)', borderRadius: 10, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 5, border: '1px solid var(--g200)' }}>
          {[['var(--g800)', 'متاح'], ['var(--g600)', 'بيوصل'], ['var(--g400)', 'مشغول']].map(([c, l]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: c, flexShrink: 0 }}></div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 7, color: 'var(--g600)' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Bottom prompt */}
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, background: '#fff', borderRadius: 16, padding: 16, border: '1px solid var(--g200)', boxShadow: '0 8px 24px rgba(0,0,0,.12)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', marginBottom: 6 }}>اضغط على عربية لعرض التفاصيل</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ flex: 1, padding: '9px 12px', background: 'var(--g100)', borderRadius: 8, border: '1px solid var(--g200)', textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>عربية</div>
            <div style={{ flex: 1, padding: '9px 12px', background: 'var(--g100)', borderRadius: 8, border: '1px solid var(--g200)', textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>موتوسيكل</div>
            <div style={{ flex: 1, padding: '9px 12px', background: 'var(--g800)', borderRadius: 8, textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: '#fff' }}>توكتوك</div>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- P03_DriverBottomSheet ---
export function P03_DriverBottomSheet() {
  return (
    <Phone>
      <div style={{ flex: 1, position: 'relative', background: 'var(--g300)', overflow: 'hidden' }}>
        <div className="map-grid" style={{ opacity: 0.4 }}></div>
        <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: 10, background: 'var(--g400)', opacity: .4 }}></div>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '45%', width: 10, background: 'var(--g400)', opacity: .4 }}></div>
        {/* Selected marker */}
        <div style={{ position: 'absolute', top: '30%', left: '40%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ background: 'var(--g800)', borderRadius: 10, padding: '6px 10px', border: '2px solid #fff', boxShadow: '0 4px 16px rgba(0,0,0,.25)' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: '#fff', fontWeight: 600 }}>عربية</div>
          </div>
          <div style={{ width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: '6px solid var(--g800)' }}></div>
        </div>
        {/* Dim overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.3)' }}></div>

        {/* Bottom Sheet */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#fff', borderRadius: '20px 20px 0 0', padding: '12px 0 20px' }}>
          {/* Handle */}
          <div style={{ width: 36, height: 4, background: 'var(--g300)', borderRadius: 2, margin: '0 auto 16px' }}></div>

          {/* Driver info */}
          <div style={{ padding: '0 20px 16px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: '1px solid var(--g100)' }}>
            <div className="av-lg"></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--g800)', marginBottom: 3 }}>محمد أحمد</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div className="stars">
                  {[1,2,3,4,5].map(s => <div key={s} className={`star${s <= 4 ? ' on' : ''}`}></div>)}
                </div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>4.8 · 312 رحلة</div>
              </div>
            </div>
            {/* Call icon */}
            <div style={{ width: 44, height: 44, background: 'var(--g800)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .9h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.36a16 16 0 006.73 6.73l1.72-1.72a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            </div>
          </div>

          {/* Vehicle info */}
          <div className="igrid" style={{ margin: 0 }}>
            <div className="icell"><div className="icell-lbl">نوع المركبة</div><div className="icell-val">عربية</div></div>
            <div className="icell"><div className="icell-lbl">الموديل</div><div className="icell-val">هيونداي i10</div></div>
            <div className="icell"><div className="icell-lbl">اللون</div><div className="icell-val">أبيض</div></div>
            <div className="icell"><div className="icell-lbl">رقم اللوحة</div><div className="icell-val">أ · 1234</div></div>
          </div>

          {/* Distance */}
          <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>على بُعد</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>2.3 كم · ~6 دقايق</div>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- P04_TripActive ---
export function P04_TripActive() {
  return (
    <Phone>
      <div style={{ flex: 1, position: 'relative', background: 'var(--g300)', overflow: 'hidden' }}>
        <div className="map-grid" style={{ opacity: 0.4 }}></div>
        {/* Route line */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <polyline points="80,300 120,260 160,220 200,180 240,150 280,130" stroke="var(--g800)" strokeWidth="3" fill="none" strokeDasharray="8 4" />
        </svg>
        {/* Start pin */}
        <div style={{ position: 'absolute', top: '70%', left: '20%', width: 12, height: 12, background: 'var(--g600)', borderRadius: '50%', border: '2px solid #fff' }}></div>
        {/* Car position */}
        <div style={{ position: 'absolute', top: '52%', left: '42%', background: 'var(--g800)', borderRadius: 10, padding: '5px 8px', border: '2px solid #fff', boxShadow: '0 2px 10px rgba(0,0,0,.25)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: '#fff' }}>سواق</div>
        </div>
        {/* Dest pin */}
        <div style={{ position: 'absolute', top: '28%', left: '68%' }}>
          <div style={{ width: 14, height: 14, background: 'var(--g900)', borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', border: '2px solid #fff' }}></div>
        </div>

        {/* Top pill */}
        <div style={{ position: 'absolute', top: 16, left: 16, right: 16 }}>
          <div style={{ background: 'var(--g800)', borderRadius: 12, padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginBottom: 2 }}>الوصول المتوقع</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 600, color: '#fff' }}>~12 دقيقة</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g400)' }}>3.7 كم متبقي</div>
          </div>
        </div>

        {/* Bottom sheet */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#fff', borderRadius: '20px 20px 0 0', padding: '12px 20px 24px' }}>
          <div style={{ width: 36, height: 4, background: 'var(--g300)', borderRadius: 2, margin: '0 auto 14px' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div className="av-md"></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>محمد أحمد · هيونداي i10</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', marginTop: 2 }}>أ · 1234 · أبيض</div>
            </div>
            <div style={{ width: 38, height: 38, background: 'var(--g100)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--g200)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--g700)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .9h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.36a16 16 0 006.73 6.73l1.72-1.72a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            </div>
          </div>
          <div style={{ background: 'var(--g100)', borderRadius: 10, padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--g200)' }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', textTransform: 'uppercase', marginBottom: 3 }}>الوجهة</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--g700)' }}>ميدان التحرير، القاهرة</div>
            </div>
            <div style={{ width: 8, height: 8, background: 'var(--g800)', borderRadius: '50%' }}></div>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- P05_RateReview ---
export function P05_RateReview() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">قيّم رحلتك</div>
        <div style={{ width: 32 }}></div>
      </div>
      <div className="content">
        {/* Success banner */}
        <div style={{ background: 'var(--g800)', padding: '24px 20px', textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, background: 'var(--g600)', borderRadius: '50%', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 4 }}>وصلت بالسلامة!</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g400)' }}>الرحلة اتنهت</div>
        </div>

        {/* Driver card */}
        <div style={{ margin: '14px 20px 0', background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', padding: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div className="av-md"></div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--g800)' }}>محمد أحمد</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', marginTop: 2 }}>هيونداي i10 · أبيض</div>
            </div>
          </div>
          {/* Star rating */}
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginBottom: 10, textTransform: 'uppercase' }}>كيف كانت الرحلة؟</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              {[1,2,3,4,5].map(s => (
                <div key={s} style={{ width: 32, height: 32, background: s <= 4 ? 'var(--g700)' : 'var(--g200)', borderRadius: 8, border: s <= 4 ? 'none' : '1.5px solid var(--g300)' }}></div>
              ))}
            </div>
          </div>
          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {['نظيف', 'محترم', 'يعرف الطريق', 'في الموعد'].map((t, i) => (
              <div key={t} className={`chip${i < 2 ? ' on' : ''}`} style={{ fontSize: 9 }}>{t}</div>
            ))}
          </div>
          {/* Comment */}
          <div style={{ background: 'var(--g100)', borderRadius: 'var(--rsm)', border: '1.5px solid var(--g300)', padding: '10px 12px', minHeight: 56 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', marginBottom: 4 }}>ملاحظات (اختياري)</div>
            <div style={{ height: 10, background: 'var(--g200)', borderRadius: 4, width: '60%' }}></div>
          </div>
        </div>

        {/* Trip summary */}
        <div className="sumcard">
          <div className="sumrow"><div className="sumkey">المسافة</div><div className="sumval">7.3 كم</div></div>
          <div className="sumrow"><div className="sumkey">المدة</div><div className="sumval">18 دقيقة</div></div>
          <div className="sumrow" style={{ borderBottom: 'none' }}><div className="sumkey">المبلغ</div><div className="sumval big">35 ج</div></div>
        </div>
        <div style={{ height: 12 }}></div>
      </div>
      <div className="sticky">
        <div className="btn-ghost">تخطي</div>
        <div className="btn-cta">إرسال التقييم</div>
      </div>
    </Phone>
  );
}
