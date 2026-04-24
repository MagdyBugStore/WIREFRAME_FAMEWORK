import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O09b_PriceManagement() {
  return (
    <Phone>
      <div className="content pb-[70px]">
        <div className="topnav">
          <div className="tn-btn"></div>
          <div className="topnav-title">إدارة الأسعار</div>
          <div className="w-[32px]"></div>
        </div>

        {/* Default price */}
        <div className="mx-[20px] mt-[14px] mb-[10px] bg-white border-[1.5px] border-[var(--g300)] rounded-[var(--rmd)] px-[14px] py-[10px]">
          <div className="font-[var(--mono)] text-[9px] text-[var(--g400)] uppercase tracking-[.07em] mb-[5px]">السعر الافتراضي / ساعة</div>
          <div className="flex items-center justify-between mt-[6px]">
            <div className="text-[26px] font-bold text-[var(--g800)] font-[var(--mono)]">150</div>
            <div className="flex flex-col gap-[4px]">
              <div className="w-[28px] h-[28px] bg-[var(--g200)] border border-[var(--g300)] rounded-[8px] flex items-center justify-center font-[var(--mono)] text-[14px] text-[var(--g600)]">
                +
              </div>
              <div className="w-[28px] h-[28px] bg-[var(--g200)] border border-[var(--g300)] rounded-[8px] flex items-center justify-center font-[var(--mono)] text-[14px] text-[var(--g600)]">
                −
              </div>
            </div>
          </div>
          <div className="font-[var(--mono)] text-[9px] text-[var(--g400)]">ج مصري / ساعة</div>
        </div>

        {/* Peak pricing */}
        <div className="mx-[20px] mb-[10px] bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
          <div className="flex items-center justify-between mb-[14px]">
            <div>
              <div className="text-[13px] font-semibold text-[var(--g800)]">أسعار الذروة</div>
              <div className="font-[var(--mono)] text-[9px] text-[var(--g400)] mt-[2px]">مضاعفة الأسعار في الأوقات المطلوبة</div>
            </div>
            <div className="toggle">
              <div className="toggle-knob"></div>
            </div>
          </div>

          {/* Peak rules */}
          <div className="bg-[var(--g100)] rounded-[var(--rsm)] p-[12px] border border-[var(--g200)]">
            <div className="flex items-center justify-between mb-[8px] pb-[8px] border-b border-[var(--g200)]">
              <div className="font-[var(--mono)] text-[10px] text-[var(--g600)]">الجمعة والسبت</div>
              <div className="flex items-center gap-[8px]">
                <div className="font-[var(--mono)] text-[12px] font-bold text-[var(--g700)]">200 ج</div>
                <div className="font-[var(--mono)] text-[8px] text-[var(--g400)]">+33%</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="font-[var(--mono)] text-[10px] text-[var(--g600)]">6:00 م — 10:00 م</div>
              <div className="flex items-center gap-[8px]">
                <div className="font-[var(--mono)] text-[12px] font-bold text-[var(--g700)]">200 ج</div>
                <div className="font-[var(--mono)] text-[8px] text-[var(--g400)]">+33%</div>
              </div>
            </div>
          </div>
          <div className="mt-[10px] py-[8px] px-[12px] border-[1.5px] border-dashed border-[var(--g300)] rounded-[var(--rsm)] font-[var(--mono)] text-[9px] text-[var(--g500)] text-center">
            + إضافة قاعدة سعر جديدة
          </div>
        </div>

        {/* Preview */}
        <div className="mx-[20px] mb-[14px] bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
          <div className="font-[var(--mono)] text-[9px] text-[var(--g400)] uppercase mb-[10px]">معاينة الأسعار هذا الأسبوع</div>
          <div className="h-[60px] flex items-end gap-[6px]">
            <div className="h-[55%] flex-1 bg-[var(--g300)] rounded-t-[3px] min-h-[8px]"></div>
            <div className="h-[55%] flex-1 bg-[var(--g300)] rounded-t-[3px] min-h-[8px]"></div>
            <div className="h-[55%] flex-1 bg-[var(--g300)] rounded-t-[3px] min-h-[8px]"></div>
            <div className="h-[55%] flex-1 bg-[var(--g300)] rounded-t-[3px] min-h-[8px]"></div>
            <div className="h-[55%] flex-1 bg-[var(--g300)] rounded-t-[3px] min-h-[8px]"></div>
            <div className="h-full flex-1 bg-[var(--g600)] rounded-t-[3px] min-h-[8px]"></div>
            <div className="h-full flex-1 bg-[var(--g600)] rounded-t-[3px] min-h-[8px]"></div>
          </div>
          <div className="flex justify-between mt-[6px]">
            <div className="font-[var(--mono)] text-[7px] text-[var(--g400)]">أح</div>
            <div className="font-[var(--mono)] text-[7px] text-[var(--g400)]">اث</div>
            <div className="font-[var(--mono)] text-[7px] text-[var(--g400)]">ثل</div>
            <div className="font-[var(--mono)] text-[7px] text-[var(--g400)]">أر</div>
            <div className="font-[var(--mono)] text-[7px] text-[var(--g400)]">خم</div>
            <div className="font-[var(--mono)] text-[7px] text-[var(--g600)] font-semibold">جم</div>
            <div className="font-[var(--mono)] text-[7px] text-[var(--g600)] font-semibold">سب</div>
          </div>
        </div>
        <div className="h-[10px]"></div>
      </div>
      <div className="sticky">
        <div className="btn-cta">حفظ الأسعار</div>
      </div>
      <div className="bnav">
        <div className="bni">
          <div className="bni-bar"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl">الرئيسية</div>
        </div>
        <div className="bni">
          <div className="bni-bar"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl">التقويم</div>
        </div>
        <div className="bni">
          <div className="bni-bar"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl">الحجوزات</div>
        </div>
        <div className="bni on">
          <div className="bni-bar on"></div>
          <div className="bni-dot"></div>
          <div className="bni-lbl on">الإعدادات</div>
        </div>
      </div>
    </Phone>
  );
}
