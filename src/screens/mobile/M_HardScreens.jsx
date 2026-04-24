import React from 'react';
import { MobileNavbar, MobileNavbarUser, MobileFooter, MobileStickyBar, MobileFilterFAB, MobileStepDots, MobileWA, MobileLiveChat, MobileFilterDrawer } from '../../components/web/MobileFrame';

/* ════════════════════════════════════════════════════
   M01 — الصفحة الرئيسية (Mobile)
════════════════════════════════════════════════════ */
export function M01_HomePage() {
  return (
    <div style={{ background: 'var(--g100)' }}>
      <MobileNavbar />

      {/* Hero — compact */}
      <div style={{ height: 200, background: 'var(--g300)', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,26,24,.75), transparent)' }} />
        <div style={{ position: 'absolute', bottom: 0, padding: '0 16px 16px' }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: '#fff', marginBottom: 4 }}>اكتشف مصر</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'rgba(255,255,255,.7)' }}>رحلات · عمرة · نايل كروز · فنادق · طيران</div>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12, fontFamily: 'var(--mono)', fontSize: 8, color: 'rgba(255,255,255,.5)', letterSpacing: '.06em' }}>HERO BANNER</div>
      </div>

      {/* Search — stacked vertically */}
      <div style={{ margin: '14px 14px 0', background: '#fff', borderRadius: 12, border: '1.5px solid var(--g200)', overflow: 'hidden' }}>
        {[['الوجهة', 'شرم الشيخ...', '110px'], ['التاريخ', 'اختر التاريخ', '90px'], ['المسافرون', '2 بالغ', '70px'], ['الميزانية', 'الحد الأقصى', '80px']].map(([lbl, ph, w], i) => (
          <div key={i} style={{ padding: '10px 14px', borderBottom: i < 3 ? '1px solid var(--g100)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{lbl}</div>
            <div style={{ height: 10, background: 'var(--g200)', borderRadius: 4, width: w }} />
          </div>
        ))}
        <div style={{ padding: '12px 14px', background: 'var(--g800)', textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, color: '#fff' }}>🔍 بحث</div>
      </div>

      {/* Category chips — horizontal scroll */}
      <div style={{ padding: '14px 0 8px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 8, padding: '0 14px' }}>
          {['الكل', 'ترفيهية', 'دينية', 'ثقافية', 'نايل كروز', 'شهر عسل', 'طيران', 'فنادق'].map((c, i) => (
            <div key={i} style={{ flexShrink: 0, padding: '6px 12px', borderRadius: 20, border: '1.5px solid', borderColor: i === 0 ? 'var(--g800)' : 'var(--g300)', background: i === 0 ? 'var(--g800)' : '#fff', fontFamily: 'var(--mono)', fontSize: 10, color: i === 0 ? '#fff' : 'var(--g600)' }}>{c}</div>
          ))}
        </div>
      </div>

      {/* Destinations — 2-col grid */}
      <div style={{ padding: '8px 14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>الوجهات</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)', textDecoration: 'underline' }}>عرض الكل</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[['شرم الشيخ', '12 رحلة'], ['الغردقة', '8 رحلات'], ['الأقصر', '5 رحلات'], ['أسوان', '4 رحلات']].map(([n, c], i) => (
            <div key={i} style={{ height: 80, background: 'var(--g200)', borderRadius: 10, position: 'relative', border: '1px solid var(--g300)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(20,20,18,.7), transparent)', borderRadius: 10 }} />
              <div style={{ position: 'absolute', bottom: 7, right: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>{n}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'rgba(255,255,255,.7)' }}>{c}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured packages — single column */}
      <div style={{ padding: '0 14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>البرامج المميزة</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)', textDecoration: 'underline' }}>عرض الكل</div>
        </div>
        {[['رحلة شرم الشيخ الفاخرة', '8,500 ج', 'ترفيهية'], ['برنامج عمرة رمضان', '35,000 ج', 'دينية'], ['نايل كروز الأقصر وأسوان', '12,000 ج', 'نايل كروز']].map(([name, price, type], i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 12, border: '1.5px solid var(--g200)', overflow: 'hidden', marginBottom: 10 }}>
            <div style={{ height: 110, background: 'var(--g200)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontFamily: 'var(--mono)', color: 'var(--g500)' }}>
              [صورة الرحلة]
              <div style={{ position: 'absolute', top: 8, right: 8, background: 'var(--g800)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 8, padding: '2px 8px', borderRadius: 12 }}>{type}</div>
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--g800)', marginBottom: 4 }}>{name}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g400)' }}>يبدأ من</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 15, fontWeight: 700, color: 'var(--g800)' }}>{price}</div>
                </div>
                <div style={{ padding: '7px 14px', background: 'var(--g800)', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 10, fontWeight: 600, color: '#fff' }}>احجز الآن</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Blog preview — 2 col */}
      <div style={{ padding: '0 14px 16px' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)', marginBottom: 10 }}>مدونة السفر</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {['دليلك للعمرة', 'أجمل شواطئ شرم'].map((t, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 10, border: '1px solid var(--g200)', overflow: 'hidden' }}>
              <div style={{ height: 70, background: 'var(--g200)' }} />
              <div style={{ padding: '8px 10px' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g500)', marginBottom: 3 }}>سياحة دينية</div>
                <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--g800)', lineHeight: 1.3 }}>{t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <MobileFooter />
      <MobileLiveChat state="closed" />
    </div>
  );
}

/* ════════════════════════════════════════════════════
   M02 — البحث ونتائج البحث (Mobile)
════════════════════════════════════════════════════ */
export function M02_SearchResults() {
  return (
    <div style={{ background: 'var(--g100)' }}>
      <MobileNavbar />

      {/* Search recap bar */}
      <div style={{ background: '#fff', padding: '10px 14px', borderBottom: '1.5px solid var(--g200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)' }}>شرم الشيخ</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>15 مارس · 2 مسافر · كل الأنواع</div>
        </div>
        <div style={{ padding: '6px 12px', border: '1.5px solid var(--g300)', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g600)' }}>تعديل</div>
      </div>

      {/* Sort chips */}
      <div style={{ padding: '10px 14px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['الأكثر حجزاً', 'السعر ↑', 'التقييم', 'المدة'].map((s, i) => (
            <div key={i} style={{ flexShrink: 0, padding: '5px 10px', borderRadius: 20, border: '1.5px solid', borderColor: i === 0 ? 'var(--g800)' : 'var(--g300)', background: i === 0 ? 'var(--g800)' : '#fff', fontFamily: 'var(--mono)', fontSize: 10, color: i === 0 ? '#fff' : 'var(--g500)' }}>{s}</div>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div style={{ padding: '0 14px 8px', fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>37 رحلة متاحة</div>

      {/* Result cards — single column */}
      <div style={{ padding: '0 14px 16px' }}>
        {[
          { name: 'رحلة شرم الشيخ الفاخرة', price: '8,500 ج', days: '5 أيام', type: 'ترفيهية', rating: '5.0' },
          { name: 'برنامج عمرة رمضان', price: '35,000 ج', days: '10 أيام', type: 'دينية', rating: '5.0' },
          { name: 'نايل كروز الأقصر وأسوان', price: '12,000 ج', days: '7 أيام', type: 'نايل كروز', rating: '4.8' },
          { name: 'شهر عسل دهب', price: '9,800 ج', days: '6 أيام', type: 'شهر عسل', rating: '4.9' },
        ].map((t, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 12, border: '1.5px solid var(--g200)', overflow: 'hidden', marginBottom: 10, display: 'flex' }}>
            <div style={{ width: 90, background: 'var(--g200)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontFamily: 'var(--mono)', color: 'var(--g400)', position: 'relative' }}>
              [صورة]
              <div style={{ position: 'absolute', top: 6, right: 6, background: 'var(--g800)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 7, padding: '1px 5px', borderRadius: 8 }}>{t.type}</div>
            </div>
            <div style={{ flex: 1, padding: '10px 12px' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--g800)', marginBottom: 3 }}>{t.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <div style={{ display: 'flex', gap: 2 }}>{[...Array(5)].map((_, si) => <div key={si} style={{ width: 7, height: 7, background: 'var(--g600)', borderRadius: 1 }} />)}</div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>{t.rating}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)' }}>{t.days}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 14, fontWeight: 700, color: 'var(--g800)' }}>{t.price}</div>
                <div style={{ padding: '6px 10px', background: 'var(--g800)', borderRadius: 7, fontFamily: 'var(--mono)', fontSize: 9, fontWeight: 600, color: '#fff' }}>تفاصيل</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter FAB */}
      <MobileFilterFAB label="فلاتر البحث" count={2} />
      {/* Filter drawer — shown when FAB tapped */}
      <MobileFilterDrawer type="tours" />
      <MobileLiveChat state="closed" />
    </div>
  );
}

/* ════════════════════════════════════════════════════
   M03 — تفاصيل الرحلة (Mobile)
════════════════════════════════════════════════════ */
export function M03_TourDetail() {
  return (
    <div style={{ background: '#fff' }}>
      <MobileNavbarUser showBack />

      {/* Gallery — full width */}
      <div style={{ position: 'relative' }}>
        <div style={{ height: 220, background: 'var(--g200)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)' }}>[صورة الرحلة الرئيسية]</div>
        <div style={{ position: 'absolute', bottom: 10, right: '50%', transform: 'translateX(50%)', display: 'flex', gap: 4 }}>
          {[0,1,2,3,4].map(i => <div key={i} style={{ width: i === 0 ? 16 : 5, height: 5, borderRadius: i === 0 ? 3 : '50%', background: i === 0 ? '#fff' : 'rgba(255,255,255,.5)' }} />)}
        </div>
        <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,.9)', padding: '3px 8px', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 8, color: 'var(--g600)', border: '1px solid var(--g300)' }}>♡ مفضلة</div>
      </div>

      {/* Title + badges */}
      <div style={{ padding: '14px 14px 0' }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
          <div style={{ background: 'var(--g800)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 9, padding: '2px 10px', borderRadius: 12 }}>ترفيهية</div>
          <div style={{ background: 'var(--g100)', color: 'var(--g600)', fontFamily: 'var(--mono)', fontSize: 9, padding: '2px 10px', borderRadius: 12, border: '1px solid var(--g200)' }}>5 أيام</div>
        </div>
        <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--g800)', marginBottom: 6, lineHeight: 1.3 }}>رحلة شرم الشيخ الفاخرة — فندق 5 نجوم</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', gap: 2 }}>{[...Array(5)].map((_, i) => <div key={i} style={{ width: 9, height: 9, background: 'var(--g700)', borderRadius: 2 }} />)}</div>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>5.0 (48 تقييم)</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>📍 شرم الشيخ</span>
        </div>
      </div>

      {/* Tabs — horizontal scroll */}
      <div style={{ display: 'flex', borderBottom: '2px solid var(--g200)', marginTop: 14, overflow: 'hidden' }}>
        {['الوصف', 'البرنامج', 'السعر يشمل', 'الشروط', 'التقييمات'].map((t, i) => (
          <div key={i} style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: 10, color: i === 0 ? 'var(--g800)' : 'var(--g400)', fontWeight: i === 0 ? 600 : 400, borderBottom: i === 0 ? '2px solid var(--g800)' : '2px solid transparent', marginBottom: -2, whiteSpace: 'nowrap', flexShrink: 0 }}>{t}</div>
        ))}
      </div>

      {/* Description */}
      <div style={{ padding: '14px 14px' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)', marginBottom: 8 }}>عن الرحلة</div>
        {[100, 90, 85, 95, 70].map((w, i) => <div key={i} style={{ height: 8, background: 'var(--g200)', borderRadius: 4, marginBottom: 6, width: `${w}%` }} />)}
      </div>

      {/* Day by day preview */}
      <div style={{ padding: '0 14px 14px' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--g800)', marginBottom: 10 }}>البرنامج اليومي</div>
        {[['1', 'يوم الوصول'], ['2', 'جولة خليج العقبة'], ['3', 'رسان الزجاجي']].map(([n, t], i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--g100)' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid var(--g300)', background: 'var(--g100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 600, color: 'var(--g600)', flexShrink: 0 }}>{n}</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--g800)', marginBottom: 4 }}>{t}</div>
              <div style={{ height: 7, background: 'var(--g200)', borderRadius: 3, width: '80%' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Sticky bottom bar */}
      <MobileStickyBar price="8,500 ج" ctaLabel="احجز الآن" />
      <MobileLiveChat state="closed" />
    </div>
  );
}

/* ════════════════════════════════════════════════════
   M04 — صفحة الدفع (Mobile)
════════════════════════════════════════════════════ */
export function M04_Payment() {
  return (
    <div style={{ background: 'var(--g100)' }}>
      <MobileNavbarUser showBack title="الدفع" />
      <MobileStepDots total={5} active={4} />

      {/* Order summary — collapsed accordion */}
      <div style={{ margin: '12px 14px', background: '#fff', borderRadius: 12, border: '1.5px solid var(--g200)', overflow: 'hidden' }}>
        <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--g800)' }}>ملخص الحجز</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)', marginTop: 2 }}>رحلة شرم الشيخ · 2 بالغ</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 15, fontWeight: 700, color: 'var(--g800)' }}>18,250 ج</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>▼</div>
          </div>
        </div>
        {/* Expanded rows */}
        <div style={{ borderTop: '1px solid var(--g100)', padding: '10px 14px' }}>
          {[['8,500 ج × 2', '17,000 ج'], ['خدمة نقل', '500 ج'], ['رسوم الخدمة', '850 ج'], ['خصم نقاط', '−100 ج']].map(([k, v], i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)' }}>{k}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g700)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Loyalty toggle */}
      <div style={{ margin: '0 14px 12px', background: '#fff', borderRadius: 12, border: '1.5px solid var(--g200)', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--g800)' }}>نقاط الولاء</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--g500)', marginTop: 2 }}>120 نقطة = 120 ج خصم</div>
        </div>
        <div style={{ width: 40, height: 22, background: 'var(--g700)', borderRadius: 11, position: 'relative' }}>
          <div style={{ width: 16, height: 16, background: '#fff', borderRadius: '50%', position: 'absolute', top: 3, right: 3 }} />
        </div>
      </div>

      {/* Payment methods */}
      <div style={{ margin: '0 14px', background: '#fff', borderRadius: 12, border: '1.5px solid var(--g200)', overflow: 'hidden', marginBottom: 12 }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--g100)', fontSize: 14, fontWeight: 600, color: 'var(--g800)' }}>طريقة الدفع</div>
        {[['💳 بطاقة ائتمان/خصم', 'Visa · Mastercard', true], ['🏦 تحويل بنكي', 'تأكيد خلال 24 ساعة', false], ['🏢 مكتب الشركة', 'حجز لمدة 48 ساعة', false]].map(([lbl, sub, active], i) => (
          <div key={i} style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i < 2 ? '1px solid var(--g100)' : 'none', background: active ? 'var(--g100)' : '#fff' }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${active ? 'var(--g700)' : 'var(--g300)'}`, boxShadow: active ? 'inset 0 0 0 4px var(--g700)' : 'none', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: 'var(--g800)' }}>{lbl}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)' }}>{sub}</div>
            </div>
          </div>
        ))}
        {/* Card fields (shown when card selected) */}
        <div style={{ padding: '12px 14px', background: 'var(--g100)', borderTop: '1px solid var(--g200)' }}>
          {['رقم البطاقة', 'الاسم على البطاقة'].map((lbl, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>{lbl}</div>
              <div style={{ height: 38, background: '#fff', border: '1.5px solid var(--g300)', borderRadius: 8 }} />
            </div>
          ))}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {['تاريخ الانتهاء', 'CVV'].map((lbl, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>{lbl}</div>
                <div style={{ height: 38, background: '#fff', border: '1.5px solid var(--g300)', borderRadius: 8 }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security note */}
      <div style={{ margin: '0 14px 80px', padding: '10px 12px', background: 'var(--g100)', borderRadius: 8, border: '1px solid var(--g200)', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g500)', lineHeight: 1.5 }}>
        🔒 مدفوعاتك محمية بتشفير SSL 256-bit
      </div>

      <MobileStickyBar price="18,250 ج" priceLabel="الإجمالي" ctaLabel="إتمام الدفع" />
    </div>
  );
}

/* ════════════════════════════════════════════════════
   M05 — الوجهات السياحية (Mobile)
════════════════════════════════════════════════════ */
export function M05_Destinations() {
  return (
    <div style={{ background: 'var(--g100)' }}>
      <MobileNavbar />

      {/* Page header */}
      <div style={{ background: '#fff', padding: '16px 14px', borderBottom: '1.5px solid var(--g200)' }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--g800)', marginBottom: 6 }}>الوجهات السياحية</div>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {['الكل (37)', 'ترفيهية', 'ثقافية', 'دينية', 'نايل كروز'].map((c, i) => (
              <div key={i} style={{ flexShrink: 0, padding: '5px 10px', borderRadius: 20, border: '1.5px solid', borderColor: i === 0 ? 'var(--g800)' : 'var(--g300)', background: i === 0 ? 'var(--g800)' : '#fff', fontFamily: 'var(--mono)', fontSize: 10, color: i === 0 ? '#fff' : 'var(--g500)' }}>{c}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Destinations 2-col grid */}
      <div style={{ padding: '14px' }}>
        {/* Featured large */}
        <div style={{ height: 140, background: 'var(--g200)', borderRadius: 12, position: 'relative', marginBottom: 10, border: '1px solid var(--g300)' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(20,20,18,.75), transparent)', borderRadius: 12 }} />
          <div style={{ position: 'absolute', top: 10, right: 10, background: 'var(--g700)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 8, padding: '2px 8px', borderRadius: 10 }}>الأكثر طلباً</div>
          <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>شرم الشيخ</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'rgba(255,255,255,.75)' }}>12 رحلة متاحة · ترفيهية · شهر عسل</div>
          </div>
        </div>

        {/* 2-col grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
          {[['الغردقة', '8 رحلات'], ['الأقصر', '5 رحلات'], ['أسوان', '4 رحلات'], ['القاهرة', '9 رحلات'], ['الإسكندرية', '6 رحلات'], ['دهب', '5 رحلات']].map(([n, c], i) => (
            <div key={i} style={{ height: 90, background: 'var(--g200)', borderRadius: 10, position: 'relative', border: '1px solid var(--g300)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(20,20,18,.7), transparent)', borderRadius: 10 }} />
              <div style={{ position: 'absolute', bottom: 8, right: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>{n}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'rgba(255,255,255,.7)' }}>{c}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Section label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '14px 0 10px' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, fontWeight: 600, color: 'var(--g600)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>دينية</div>
          <div style={{ flex: 1, height: 1, background: 'var(--g200)' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[['مكة المكرمة', '8 برامج'], ['المدينة المنورة', '6 برامج']].map(([n, c], i) => (
            <div key={i} style={{ height: 90, background: 'var(--g200)', borderRadius: 10, position: 'relative', border: '1px solid var(--g300)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(20,20,18,.7), transparent)', borderRadius: 10 }} />
              <div style={{ position: 'absolute', bottom: 8, right: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>{n}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'rgba(255,255,255,.7)' }}>{c}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div style={{ background: 'var(--g800)', borderRadius: 12, padding: '16px 14px', marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[['37+', 'برنامج سياحي'], ['12', 'وجهة مميزة'], ['5,000+', 'عميل سعيد'], ['10 سنوات', 'خبرة']].map(([v, l], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, color: '#fff' }}>{v}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--g400)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <MobileFooter />
      <MobileLiveChat state="closed" />
    </div>
  );
}
