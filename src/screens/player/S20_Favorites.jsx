import React from 'react';
import Phone from '../../components/ui/Phone';
import FCard from '../../components/ui/FCard';

export default function S20_Favorites() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">المفضلة</div>
        <div className="w-[32px]"></div>
      </div>
      <div className="content">
        <div className="pt-[14px]">
          {/* Reusing FCard component — consistent with Home and Search */}
          <FCard name="ملعب النجوم" price="150 ج/ساعة" rating="4.8" address="مدينة نصر، القاهرة" format="5×5" />
          <FCard name="ملعب الأبطال" price="120 ج/ساعة" rating="4.6" imgBg="var(--g300)" address="التجمع، القاهرة" format="6×6" />
        </div>
      </div>
    </Phone>
  );
}
