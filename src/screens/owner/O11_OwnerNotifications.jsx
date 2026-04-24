import React from 'react';
import Phone from '../../components/ui/Phone';
import BottomNav from '../../components/ui/BottomNav';

export default function O11_OwnerNotifications() {
  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">الإشعارات</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)', textDecoration: 'underline' }}>قراءة الكل</div>
      </div>
      <div className="content">
        <div className="notif-grp">اليوم</div>
        <div className="notif">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <div className="notif-title">حجز جديد!</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--g400)' }}>الآن</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)' }}>
              محمد سامي حجز الساعة 12:00 م اليوم.
            </div>
          </div>
        </div>

        <div className="notif">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <div className="notif-title">تأكيد دفع</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--g400)' }}>منذ ساعة</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)' }}>
              تم استلام 150 ج.م من أحمد علي.
            </div>
          </div>
        </div>

        <div className="notif-grp">أمس</div>
        <div className="notif read">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <div className="notif-title" style={{ color: 'var(--g600)' }}>تقييم جديد</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--g400)' }}>أمس</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)' }}>
              خالد حسن قيّمك ⭐⭐⭐⭐⭐
            </div>
          </div>
        </div>

        <div className="notif read">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <div className="notif-title" style={{ color: 'var(--g600)' }}>إلغاء حجز</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--g400)' }}>أمس</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)' }}>
              تم إلغاء حجز الساعة 4:00 م
            </div>
          </div>
        </div>

        <div className="notif-grp">قبل كده</div>
        <div className="notif read">
          <div className="notif-dot"></div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
              <div className="notif-title" style={{ color: 'var(--g600)' }}>تم تحويل الأرباح</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: 'var(--g400)' }}>3 مارس</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)' }}>
              تم تحويل 1,200 ج لحسابك
            </div>
          </div>
        </div>

        <div style={{ height: '20px' }}></div>
      </div>
      <BottomNav activeIndex={3} variant="owner" />
    </Phone>
  );
}
