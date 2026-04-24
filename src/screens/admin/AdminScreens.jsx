import React from 'react';
import Phone from '../../components/ui/Phone';

// --- A01_AdminDashboard ---
const PENDING = [
  { name: 'محمد حسن', type: 'عربية', time: 'منذ ساعتين' },
  { name: 'خالد عمر', type: 'توكتوك', time: 'منذ 4 ساعات' },
  { name: 'إبراهيم سيد', type: 'موتوسيكل', time: 'أمس' },
];

export function A01_AdminDashboard() {
  return (
    <Phone>
      <div className="content" style={{ background: 'var(--g100)' }}>
        {/* Header */}
        <div style={{ background: 'var(--g800)', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>لوحة التحكم</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>الأدمن</div>
          </div>
          <div className="av-sm" style={{ background: 'var(--g600)', border: '2px solid var(--g500)' }}></div>
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '14px 20px 0' }}>
          {[['3', 'بانتظار المراجعة', true], ['48', 'كباتن نشطين', false], ['12', 'رحلات اليوم', false], ['2', 'محظورين', false]].map(([n, l, hi]) => (
            <div key={l} style={{ background: hi ? 'var(--g800)' : '#fff', borderRadius: 'var(--rmd)', border: `1px solid ${hi ? 'var(--g700)' : 'var(--g200)'}`, padding: '14px' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: hi ? 'var(--g400)' : 'var(--g400)', textTransform: 'uppercase', marginBottom: 6 }}>{l}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 24, fontWeight: 700, color: hi ? '#fff' : 'var(--g800)' }}>{n}</div>
            </div>
          ))}
        </div>

        {/* Pending review list */}
        <div style={{ padding: '14px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)' }}>بانتظار المراجعة</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', textDecoration: 'underline' }}>الكل</div>
          </div>
          {PENDING.map((p, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 'var(--rmd)', border: '1.5px solid var(--g200)', padding: '12px 14px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="av-md"></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)', marginBottom: 3 }}>{p.name}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>{p.type} · {p.time}</div>
              </div>
              <div className="badge pending">مراجعة</div>
              <div className="chevron"></div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ padding: '4px 20px 20px', display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, padding: '10px', background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g600)' }}>قائمة الكباتن</div>
          <div style={{ flex: 1, padding: '10px', background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g600)' }}>المحظورين</div>
        </div>
      </div>
    </Phone>
  );
}

// --- A02_CaptainReview ---
export function A02_CaptainReview() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">مراجعة الكابتن</div>
        <div className="badge pending" style={{ flexShrink: 0 }}>جديد</div>
      </div>
      <div className="content" style={{ background: 'var(--g100)' }}>
        {/* Captain header */}
        <div style={{ background: '#fff', padding: '16px 20px', borderBottom: '1px solid var(--g200)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="av-lg"></div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--g800)', marginBottom: 3 }}>محمد حسن علي</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', marginBottom: 6 }}>انضم: الأحد 8 مارس 2026</div>
            <div className="badge pending">في انتظار المراجعة</div>
          </div>
        </div>

        {/* Personal data */}
        <div style={{ padding: '14px 20px 0' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>البيانات الشخصية</div>
          <div style={{ background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', overflow: 'hidden', marginBottom: 12 }}>
            {[['الاسم الكامل', 'محمد حسن علي'], ['الرقم القومي', '29901011234567'], ['رقم الموبايل', '+20 1012345678'], ['العنوان', 'مدينة نصر، القاهرة']].map(([k, v]) => (
              <div key={k} className="sumrow">
                <div className="sumkey">{k}</div>
                <div className="sumval">{v}</div>
              </div>
            ))}
          </div>

          {/* Vehicle data */}
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>بيانات المركبة</div>
          <div style={{ background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', overflow: 'hidden', marginBottom: 12 }}>
            {[['النوع', 'عربية'], ['الماركة / الموديل', 'هيونداي i10 — 2020'], ['اللوحة', 'أ · ب · ج · 1234'], ['اللون', 'أبيض']].map(([k, v]) => (
              <div key={k} className="sumrow">
                <div className="sumkey">{k}</div>
                <div className="sumval">{v}</div>
              </div>
            ))}
          </div>

          {/* Documents */}
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>الوثائق المرفوعة</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
            {[['بطاقة الرقم القومي', true], ['رخصة السيارة', true], ['رخصة القيادة الشخصية', true], ['توكيل السيارة', false]].map(([doc, uploaded]) => (
              <div key={doc} style={{ background: '#fff', borderRadius: 'var(--rsm)', border: '1px solid var(--g200)', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, background: uploaded ? 'var(--g200)' : 'var(--g100)', borderRadius: 8, flexShrink: 0, border: '1px solid var(--g300)' }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--g700)' }}>{doc}</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: uploaded ? 'var(--g500)' : 'var(--g400)', marginTop: 2 }}>{uploaded ? 'تم الرفع' : 'لم يُرفع — اختياري'}</div>
                </div>
                {uploaded && (
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g600)', textDecoration: 'underline' }}>عرض</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="sticky">
        <div className="btn-ghost">رفض</div>
        <div className="btn-cta">موافقة</div>
      </div>
    </Phone>
  );
}

// --- A03_ApproveReject ---
export function A03_ApproveReject() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">قرار المراجعة</div>
        <div style={{ width: 32 }}></div>
      </div>
      <div className="content" style={{ background: 'var(--g100)' }}>
        {/* Captain mini card */}
        <div style={{ margin: '14px 20px 0', background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', padding: '14px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="av-md"></div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>محمد حسن علي</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', marginTop: 2 }}>عربية · هيونداي i10</div>
          </div>
        </div>

        {/* Decision tabs */}
        <div style={{ margin: '14px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div style={{ padding: '14px', background: 'var(--g800)', borderRadius: 'var(--rmd)', textAlign: 'center', border: '2px solid var(--g700)' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 3 }}>موافقة</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)' }}>تفعيل الحساب فوراً</div>
          </div>
          <div style={{ padding: '14px', background: '#fff', borderRadius: 'var(--rmd)', textAlign: 'center', border: '1.5px solid var(--g300)' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g600)', marginBottom: 3 }}>رفض</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)' }}>مع إرسال سبب</div>
          </div>
        </div>

        {/* Approve section */}
        <div style={{ margin: '14px 20px 0' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>رسالة التفعيل للكابتن</div>
          <div style={{ background: '#fff', borderRadius: 'var(--rmd)', border: '1.5px solid var(--g600)', padding: '12px 14px', minHeight: 80 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)', lineHeight: 1.6 }}>تم قبول طلبك والموافقة على حسابك كـ كابتن. يمكنك الآن بدء استقبال الرحلات. مبروك!</div>
          </div>
        </div>

        {/* Note */}
        <div style={{ margin: '10px 20px 0' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 }}>ملاحظة داخلية (اختياري)</div>
          <div style={{ background: '#fff', borderRadius: 'var(--rsm)', border: '1.5px solid var(--g300)', padding: '10px 14px', minHeight: 56 }}>
            <div style={{ height: 10, background: 'var(--g200)', borderRadius: 4, width: '50%' }}></div>
          </div>
        </div>

        <div className="infonote" style={{ margin: '12px 20px 0' }}>سيصل إشعار للكابتن فوراً بعد تأكيد القرار.</div>
        <div style={{ height: 16 }}></div>
      </div>
      <div className="sticky">
        <div className="btn-cta">تأكيد الموافقة</div>
      </div>
    </Phone>
  );
}

// --- A04_CaptainsList ---
const CAPTAINS = [
  { name: 'محمد حسن', type: 'عربية', status: 'نشط', rating: '4.9' },
  { name: 'خالد عمر', type: 'توكتوك', status: 'نشط', rating: '4.7' },
  { name: 'إبراهيم سيد', type: 'موتوسيكل', status: 'غير نشط', rating: '4.5' },
  { name: 'أحمد علي', type: 'عربية', status: 'محظور', rating: '3.8' },
  { name: 'سامي محمود', type: 'بديل توكتوك', status: 'نشط', rating: '4.8' },
];

export function A04_CaptainsList() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الكباتن</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', textDecoration: 'underline' }}>فلتر</div>
      </div>
      <div className="content" style={{ background: 'var(--g100)' }}>
        {/* Search */}
        <div style={{ padding: '12px 20px', background: '#fff', borderBottom: '1px solid var(--g200)' }}>
          <div className="search">
            <div className="search-circle"></div>
            <div className="search-line"></div>
          </div>
        </div>

        {/* Filter chips */}
        <div style={{ padding: '10px 20px', background: '#fff', borderBottom: '1px solid var(--g200)' }}>
          <div className="chips">
            <div className="chip on">الكل (53)</div>
            <div className="chip">نشط (48)</div>
            <div className="chip">غير نشط (3)</div>
            <div className="chip">محظور (2)</div>
          </div>
        </div>

        {/* List */}
        <div style={{ padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CAPTAINS.map((c, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 'var(--rmd)', border: '1px solid var(--g200)', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="av-md"></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)', marginBottom: 3 }}>{c.name}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>{c.type} · ⭐ {c.rating}</div>
              </div>
              <div className={`badge ${c.status === 'نشط' ? 'confirmed' : c.status === 'محظور' ? 'cancelled' : 'ended'}`}>{c.status}</div>
              <div className="chevron"></div>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

// --- A05_CaptainProfile ---
export function A05_CaptainProfile() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">بروفايل الكابتن</div>
        <div style={{ width: 32 }}></div>
      </div>
      <div className="content" style={{ background: 'var(--g100)' }}>
        {/* Profile header */}
        <div style={{ background: '#fff', padding: '20px', textAlign: 'center', borderBottom: '1px solid var(--g200)' }}>
          <div className="av-xl" style={{ margin: '0 auto 12px' }}></div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--g800)', marginBottom: 4 }}>محمد حسن علي</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', marginBottom: 10 }}>عربية · انضم مارس 2025</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            {[['4.8', 'تقييم'], ['312', 'رحلة'], ['نشط', 'الحالة']].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 700, color: 'var(--g800)' }}>{v}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Data sections */}
        <div style={{ padding: '14px 20px 0' }}>
          <div className="menu-sec" style={{ marginBottom: 12 }}>
            <div className="menu-sec-lbl">البيانات الشخصية</div>
            {[['الموبايل', '+20 1012345678'], ['الرقم القومي', '29901011234567'], ['العنوان', 'مدينة نصر']].map(([k, v]) => (
              <div key={k} className="menu-item">
                <div className="menu-item-lbl" style={{ color: 'var(--g500)', fontSize: 11 }}>{k}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--g700)' }}>{v}</div>
              </div>
            ))}
          </div>

          <div className="menu-sec" style={{ marginBottom: 12 }}>
            <div className="menu-sec-lbl">المركبة</div>
            {[['النوع', 'عربية'], ['الماركة', 'هيونداي i10 — أبيض'], ['اللوحة', 'أ · ب · ج · 1234']].map(([k, v]) => (
              <div key={k} className="menu-item">
                <div className="menu-item-lbl" style={{ color: 'var(--g500)', fontSize: 11 }}>{k}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--g700)' }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Ban section */}
          <div style={{ background: '#fff', borderRadius: 'var(--rmd)', border: '1.5px solid var(--g300)', padding: '14px', marginBottom: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)', marginBottom: 6 }}>حظر مؤقت</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', marginBottom: 12 }}>حظر الكابتن من استقبال رحلات لفترة محددة</div>
            <div>
              <div className="inp-lbl">مدة الحظر</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
                {['24 ساعة', '3 أيام', 'أسبوع'].map((d, i) => (
                  <div key={d} className={`tcard${i === 1 ? ' on' : ''}`} style={{ padding: '10px 6px' }}>
                    <div className="tcard-lbl" style={{ fontSize: 9 }}>{d}</div>
                  </div>
                ))}
              </div>
              <div className="inp-lbl">سبب الحظر</div>
              <div style={{ background: 'var(--g100)', borderRadius: 'var(--rsm)', border: '1.5px solid var(--g300)', padding: '10px 12px', minHeight: 48, marginBottom: 10 }}>
                <div style={{ height: 9, background: 'var(--g200)', borderRadius: 4, width: '70%' }}></div>
              </div>
              <div className="btn-danger" style={{ display: 'block', textAlign: 'center', padding: '11px' }}>تطبيق الحظر</div>
            </div>
          </div>

          <div style={{ height: 20 }}></div>
        </div>
      </div>
    </Phone>
  );
}
