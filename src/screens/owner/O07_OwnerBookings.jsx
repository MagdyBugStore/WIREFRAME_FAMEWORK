import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

const bookings = {
  today: [
    { name: 'محمد سامي', time: '12:00 م — 1:00 م', badge: 'confirmed' },
    { name: 'أحمد علي', time: '3:00 م — 4:00 م', badge: 'confirmed' },
  ],
  tomorrow: [
    { name: 'خالد حسن', time: '10:00 ص — 11:00 ص', badge: 'confirmed' },
  ],
};

export default function O07_OwnerBookings() {
  return (
    <Phone>
      <div className="relative flex flex-col flex-1">
        <div className="white-block">
          <div className="text-[18px] font-bold text-[var(--g800)]">الحجوزات</div>
        </div>
        <div className="tabs">
          <div className="tab on">القادمة</div>
          <div className="tab">السابقة</div>
          <div className="tab">الملغية</div>
        </div>
        <div className="bg-[var(--g100)] pt-[12px] flex-1">
          <div className="pt-0 px-[20px] pb-[8px] text-[9px] text-[var(--g400)] uppercase tracking-[0.08em]" style={{ fontFamily: 'var(--mono)' }}>
            اليوم
          </div>
          {bookings.today.map((b, i) => (
            <div key={i} className="mt-0 mx-[20px] mb-[8px] bg-white border border-[var(--g200)] rounded-[var(--rmd)] py-[12px] px-[14px] flex items-center gap-[10px]">
              <div className="av-sm"></div>
              <div className="flex-1">
                <div className="text-[12px] font-semibold text-[var(--g800)]">{b.name}</div>
                <div className="text-[9px] text-[var(--g500)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>{b.time}</div>
              </div>
              
            </div>
          ))}

          <div className="pt-[12px] px-[20px] pb-[8px] text-[9px] text-[var(--g400)] uppercase tracking-[0.08em]" style={{ fontFamily: 'var(--mono)' }}>
            غداً
          </div>
          {bookings.tomorrow.map((b, i) => (
            <div key={i} className="mt-0 mx-[20px] mb-[8px] bg-white border border-[var(--g200)] rounded-[var(--rmd)] py-[12px] px-[14px] flex items-center gap-[10px]">
              <div className="av-sm"></div>
              <div className="flex-1">
                <div className="text-[12px] font-semibold text-[var(--g800)]">{b.name}</div>
                <div className="text-[9px] text-[var(--g500)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>{b.time}</div>
              </div>
              
            </div>
          ))}
        </div>

        <button
          type="button"
          className="absolute bottom-[92px] right-[20px] w-[52px] h-[52px] rounded-full bg-[var(--g700)] text-white flex items-center justify-center border border-[rgba(255,255,255,0.14)] shadow-[0_14px_30px_rgba(0,0,0,0.20)]"
          onClick={() => { window.location.hash = 'O13'; }}
          style={{ fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '0.08em', outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
        >
          QR
        </button>

        <BottomNav activeIndex={2} variant="owner" />
      </div>
    </Phone>
  );
}
