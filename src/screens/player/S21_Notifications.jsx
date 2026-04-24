import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

const notifications = [
  { title: 'تذكير بالحجز', body: 'حجزك في ملعب النجوم سيبدأ خلال ساعة.', time: 'الآن', read: false, group: 'اليوم' },
  { title: 'تم تأكيد الحجز', body: 'تم تأكيد حجزك بنجاح. نتمنى لك وقتاً ممتعاً!', time: 'منذ ساعتين', read: false },
  { title: 'عرض خاص', body: 'احصل على خصم 20% على حجزك القادم في ملعب الأبطال.', time: 'أمس', read: true, group: 'أمس' },
  { title: 'انتهى حجزك', body: 'كيف كانت تجربتك في ملعب الهدف؟ قيّم الآن.', time: 'أمس', read: true },
];

export default function S21_Notifications() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الإشعارات</div>
        {/* Mark all as read button */}
        <div className="text-[9px] text-[var(--g500)] underline" style={{ fontFamily: 'var(--mono)' }}>
          قراءة الكل
        </div>
      </div>
      <div className="content">
        {notifications.map((n, i) => (
          <div key={i}>
            {n.group && <div className="notif-grp">{n.group}</div>}
            {/* Fixed: duplicate justifyContent typo gone, proper .notif class used */}
            <div className={`notif${n.read ? ' read' : ''}`}>
              <div className="notif-dot"></div>
              <div className="flex-1">
                <div className="flex justify-between mb-[3px]">
                  <div className={`notif-title${n.read ? ' text-[var(--g600)]' : ''}`}>{n.title}</div>
                  <div className="text-[8px] text-[var(--g400)] flex-shrink-0 me-[8px]" style={{ fontFamily: 'var(--mono)' }}>{n.time}</div>
                </div>
                <div className="text-[9px] text-[var(--g500)] leading-[1.5]" style={{ fontFamily: 'var(--mono)' }}>{n.body}</div>
              </div>
            </div>
          </div>
        ))}
        <div className="sp-lg"></div>
      </div>
      <BottomNav activeIndex={3} variant="player" />
    </Phone>
  );
}
