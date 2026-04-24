import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S08_FieldDetails() {
  return (
    <Phone>
      <div className="content">
        {/* Carousel — no double wrapper, btns + dots inside */}
        <div className="carousel">
          [Gallery Image]
          <div className="carousel-btns">
            <div className="ovl-btn">←</div>
            <div className="ovl-btn">♡</div>
          </div>
          <div className="carousel-dots">
            <div className="cdot on"></div>
            <div className="cdot"></div>
            <div className="cdot"></div>
            <div className="cdot"></div>
          </div>
        </div>

        {/* Name + tags + rating — clean block, no orphaned lines */}
        <div className="bg-white px-[20px] pt-[14px] pb-[12px] border-b border-[var(--g200)]">
          <div className="text-[19px] font-bold text-[var(--g800)] mb-[8px]">ملعب النجوم</div>
          <div className="flex gap-[6px] mb-[10px]">
            <div className="chip text-[9px] py-[4px] px-[10px]">خماسي</div>
            <div className="chip text-[9px] py-[4px] px-[10px]">مسقوف</div>
            <div className="chip text-[9px] py-[4px] px-[10px]">عشب صناعي</div>
          </div>
          {/* Rating row — stars + count + location on separate line */}
          <div className="flex items-center gap-[8px]">
            <div className="stars">
              <div className="star on"></div>
              <div className="star on"></div>
              <div className="star on"></div>
              <div className="star on"></div>
              <div className="star"></div>
            </div>
            <div className="text-[10px] text-[var(--g600)] font-semibold" style={{ fontFamily: 'var(--mono)' }}>4.8</div>
            <div className="text-[10px] text-[var(--g400)]" style={{ fontFamily: 'var(--mono)' }}>· 47 تقييم</div>
          </div>
          <div className="mt-[6px] text-[9px] text-[var(--g400)]" style={{ fontFamily: 'var(--mono)' }}>
            مدينة نصر، القاهرة · 1.2 كم
          </div>
        </div>

        {/* Info grid */}
        <div className="igrid">
          <div className="icell"><div className="icell-lbl">السعر</div><div className="icell-val">150 ج/س</div></div>
          <div className="icell"><div className="icell-lbl">اللاعبين</div><div className="icell-val">10 لاعب</div></div>
          <div className="icell"><div className="icell-lbl">الأرضية</div><div className="icell-val">عشب صناعي</div></div>
          <div className="icell"><div className="icell-lbl">المدة</div><div className="icell-val">ساعة</div></div>
        </div>

        {/* Amenities */}
        <div className="amen">
          <div className="amen-item">🔆 إضاءة</div>
          <div className="amen-item">🅿️ جراج</div>
          <div className="amen-item no">🚿 دش</div>
          <div className="amen-item">☕ كافيه</div>
        </div>

        {/* Reviews section */}
        <div className="bg-white px-[20px] pt-[14px] pb-[12px] border-b border-[var(--g200)]">
          <div className="flex justify-between items-center mb-[12px]">
            <div className="text-[14px] font-semibold text-[var(--g800)]">التقييمات</div>
            <div className="text-[9px] text-[var(--g500)] underline" style={{ fontFamily: 'var(--mono)' }}>شوف الكل</div>
          </div>
          <div className="review">
            <div className="review-top">
              <div className="review-av"></div>
              <div>
                <div className="text-[12px] font-semibold text-[var(--g700)]">محمد أحمد</div>
                <div className="stars mt-[2px]">
                  <div className="star on"></div><div className="star on"></div><div className="star on"></div><div className="star on"></div><div className="star on"></div>
                </div>
              </div>
              <div className="ms-auto text-[8px] text-[var(--g400)]" style={{ fontFamily: 'var(--mono)' }}>منذ أسبوع</div>
            </div>
            <div className="tl h7 w85 m-0"></div>
            <div className="tl h7 w60 mt-[5px]"></div>
          </div>
        </div>

        <div className="h-[20px]"></div>
      </div>

      {/* Sticky CTA */}
      <div className="sticky">
        <div>
          <div className="sp-lbl">السعر/ساعة</div>
          <div className="sp-val">150 ج</div>
        </div>
        <div className="btn-cta">احجز الآن</div>
      </div>
    </Phone>
  );
}
