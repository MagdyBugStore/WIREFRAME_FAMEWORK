import React from 'react';
import { Phone, BottomNav } from '../../lib';

const days = [
  { label: 'السبت', on: true, from: '08:00 ص', to: '12:00 ص' },
  { label: 'الأحد', on: true, from: '08:00 ص', to: '12:00 ص' },
  { label: 'الاثنين', on: true, from: '08:00 ص', to: '12:00 ص' },
  { label: 'الثلاثاء', on: true, from: '08:00 ص', to: '12:00 ص' },
  { label: 'الأربعاء', on: true, from: '08:00 ص', to: '12:00 ص' },
  { label: 'الخميس', on: true, from: '08:00 ص', to: '02:00 ص' },
  { label: 'الجمعة', on: false },
];

const closures = [
  {
    id: 'c1',
    fromDate: 'الأحد، 8 مارس 2026',
    toDate: 'الاثنين، 9 مارس 2026',
    fromTime: '08:00 ص',
    toTime: '12:00 ص',
    note: 'صيانة دورية',
  },
];

export default function O09_ScheduleManagement({ previewScreenId } = {}) {
  const activeId = previewScreenId ?? window.location.hash.replace('#', '');
  const isAddClosure = activeId === 'O09b';
  const isClosureDetails = activeId === 'O09c';

  if (isClosureDetails) {
    const c = closures[0];
    return (
      <Phone>
        <div className="topnav">
          <button
            type="button"
            className="tn-btn"
            onClick={() => { window.location.hash = 'O09'; }}
            style={{ outline: 'none', border: 'none', background: 'transparent', appearance: 'none', WebkitAppearance: 'none' }}
          ></button>
          <div className="topnav-title">تفاصيل الإغلاق</div>
          <div className="w-[32px]"></div>
        </div>

        <div className="content">
          <div className="mt-[14px] mx-[20px] mb-[12px] bg-[var(--g100)] border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px]" style={{ fontFamily: 'var(--mono)' }}>
              الفترة
            </div>

            <div className="mb-[10px]">
              <div className="inp-lbl">من</div>
              <div className="inp-field">{c.fromDate}</div>
            </div>

            <div className="mb-[10px]">
              <div className="inp-lbl">إلى</div>
              <div className="inp-field">{c.toDate}</div>
            </div>

            <div className="flex gap-[12px]">
              <div className="flex-1">
                <div className="inp-lbl">من الساعة</div>
                <div className="inp-field">{c.fromTime}</div>
              </div>
              <div className="flex-1">
                <div className="inp-lbl">إلى الساعة</div>
                <div className="inp-field">{c.toTime}</div>
              </div>
            </div>
          </div>

          <div className="mx-[20px] mb-[14px] bg-[var(--g100)] border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px]" style={{ fontFamily: 'var(--mono)' }}>
              السبب
            </div>
            <div>
              <div className="inp-lbl">ملاحظة</div>
              <div className="inp-field">{c.note}</div>
            </div>
          </div>

          <div className="px-[20px] flex flex-col gap-[10px] pb-[16px]">
            <button type="button" className="btn-cta block text-center p-[13px]" onClick={() => { window.location.hash = 'O09b'; }}>
              تعديل
            </button>
            <button type="button" className="btn-danger block text-center p-[12px]" onClick={() => { window.location.hash = 'O09'; }}>
              حذف فترة الإغلاق
            </button>
          </div>
        </div>

        <BottomNav activeIndex={3} variant="owner" />
      </Phone>
    );
  }

  if (isAddClosure) {
    return (
      <Phone>
        <div className="topnav">
          <button
            type="button"
            className="tn-btn"
            onClick={() => { window.location.hash = 'O09'; }}
            style={{ outline: 'none', border: 'none', background: 'transparent', appearance: 'none', WebkitAppearance: 'none' }}
          ></button>
          <div className="topnav-title">إضافة فترة إغلاق</div>
          <div className="w-[32px]"></div>
        </div>

        <div className="content">
          <div className="mt-[14px] mx-[20px] mb-[12px] bg-[var(--g100)] border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px]" style={{ fontFamily: 'var(--mono)' }}>
              الفترة
            </div>

            <div className="mb-[10px]">
              <div className="inp-lbl">من</div>
              <div className="inp-field">الأحد، 8 مارس 2026</div>
            </div>

            <div className="mb-[10px]">
              <div className="inp-lbl">إلى</div>
              <div className="inp-field">الاثنين، 9 مارس 2026</div>
            </div>

            <div className="flex gap-[12px]">
              <div className="flex-1">
                <div className="inp-lbl">من الساعة</div>
                <div className="inp-field">08:00 ص</div>
              </div>
              <div className="flex-1">
                <div className="inp-lbl">إلى الساعة</div>
                <div className="inp-field">12:00 ص</div>
              </div>
            </div>
          </div>

          <div className="mx-[20px] mb-[14px] bg-[var(--g100)] border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px]" style={{ fontFamily: 'var(--mono)' }}>
              السبب
            </div>
            <div>
              <div className="inp-lbl">ملاحظة</div>
              <div className="inp-field">صيانة دورية</div>
            </div>
          </div>

          <div className="px-[20px] flex flex-col gap-[10px] pb-[16px]">
            <button type="button" className="btn-cta block text-center p-[13px]" onClick={() => { window.location.hash = 'O09'; }}>
              إضافة
            </button>
            <button type="button" className="btn-danger block text-center p-[12px]" onClick={() => { window.location.hash = 'O09'; }}>
              إلغاء
            </button>
          </div>
        </div>

        <BottomNav activeIndex={3} variant="owner" />
      </Phone>
    );
  }

  return (
    <Phone>
      <div className="topnav">
        <div className="tn-btn"></div>
        <div className="topnav-title">إدارة الجدول</div>
        <div className="w-[32px]"></div>
      </div>
      <div className="content">
        <div className="pt-[14px] px-[20px] pb-0">
          <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px]" style={{ fontFamily: 'var(--mono)' }}>
            ساعات العمل
          </div>
          <div className="flex flex-col gap-[8px]">
            {days.map(d => (
              <div key={d.label} className={`cl-item${d.on ? '' : ' off'}`}>
                <div className={`checkbox${d.on ? ' on' : ''}`}></div>
                <div className="cl-day">{d.label}</div>
                {d.on && (
                  <div className="cl-times">
                    <div className="cl-tf flex items-center justify-center">
                      <span className="text-[7px] text-[var(--g600)]" style={{ fontFamily: 'var(--mono)' }}>{d.from}</span>
                    </div>
                    <div className="cl-arrow">→</div>
                    <div className="cl-tf flex items-center justify-center">
                      <span className="text-[7px] text-[var(--g600)]" style={{ fontFamily: 'var(--mono)' }}>{d.to}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Temporary closure */}
        <div className="px-[20px] pb-[14px]">
          <div className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px] mt-[8px]" style={{ fontFamily: 'var(--mono)' }}>
            إغلاق مؤقت
          </div>
          {closures.length > 0 && (
            <button
              type="button"
              className="w-full bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px] flex items-center justify-between mb-[10px]"
              onClick={() => { window.location.hash = 'O09c'; }}
              style={{ outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
            >
              <div className="text-right">
                <div className="text-[12px] font-semibold text-[var(--g800)]">فترة إغلاق</div>
                <div className="text-[9px] text-[var(--g500)] mt-[4px]" style={{ fontFamily: 'var(--mono)' }}>
                  {closures[0].fromDate} — {closures[0].toDate}
                </div>
                <div className="text-[9px] text-[var(--g500)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>
                  {closures[0].fromTime} — {closures[0].toTime}
                </div>
              </div>
              <div className="chevron"></div>
            </button>
          )}
          <button
            type="button"
            className="btn-ghost block text-center p-[10px] text-[12px]"
            onClick={() => { window.location.hash = 'O09b'; }}
            style={{ outline: 'none', border: 'none', background: 'transparent', appearance: 'none', WebkitAppearance: 'none' }}
          >
            + إضافة فترة إغلاق
          </button>
        </div>
      </div>
      <BottomNav activeIndex={3} variant="owner" />
    </Phone>
  );
}
