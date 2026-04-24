import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

export default function S14_MyBookings() {
  return (
    <Phone>
      <div className="white-block">
        <div className="text-[18px] font-bold text-[var(--g800)]">حجوزاتي</div>
      </div>
      <div className="tabs">
        <div className="tab on">القادمة</div>
        <div className="tab">المنتهية</div>
        <div className="tab">الملغية</div>
      </div>
      <div className="bg-[var(--g100)] pt-[12px] flex-1">
        <div className="bcard">
          {/* Image label added for wireframe clarity */}
          <div className="bcard-img">[Content<br />Image]</div>
          <div className="bcard-body">
            <div className="bcard-title">ملعب النجوم</div>
            <div className="bcard-line" style={{ width: '75%' }}></div>
            <div className="bcard-line" style={{ width: '45%' }}></div>
            <div className="bcard-footer">
              
              <div className="bcard-price">150 ج</div>
            </div>
            <div className="bcard-actions">
              {/* Primary action first, destructive last */}
              <div className="bcard-btn primary">تذكرة</div>
              <div className="bcard-btn">إلغاء</div>
            </div>
          </div>
        </div>

        <div className="bcard">
          <div className="bcard-img">[Content<br />Image]</div>
          <div className="bcard-body">
            <div className="bcard-title">ملعب الأبطال</div>
            <div className="bcard-line" style={{ width: '65%' }}></div>
            <div className="bcard-line" style={{ width: '40%' }}></div>
            <div className="bcard-footer">
              
              <div className="bcard-price">120 ج</div>
            </div>
            <div className="bcard-actions">
              <div className="bcard-btn primary">تذكرة</div>
              <div className="bcard-btn">إلغاء</div>
            </div>
          </div>
        </div>
      </div>
      <BottomNav activeIndex={2} variant="player" />
    </Phone>
  );
}
