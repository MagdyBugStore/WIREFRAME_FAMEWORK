import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S11b_BookingSummaryNoCard() {
    return (
        <Phone>
            <div className="topnav">
                <div className="tn-btn"></div>
                <div className="topnav-title">مراجعة الحجز</div>
                <div className="w-[32px]"></div>
            </div>

            <div className="content">
                <div className="sumcard mt-[14px] mx-[20px]">
                    <div className="py-[12px] px-[14px] border-b border-[var(--g200)] flex items-center gap-[12px]">
                        <div className="w-[56px] h-[56px] bg-[var(--g200)] rounded-[8px] flex-shrink-0 flex items-center justify-center text-[7px] text-[var(--g400)] text-center" style={{ fontFamily: 'var(--mono)' }}>
                            [Content<br />Image]
                        </div>
                        <div>
                            <div className="text-[14px] font-semibold text-[var(--g800)]">ملعب النجوم</div>
                            <div className="text-[9px] text-[var(--g500)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>مدينة نصر، القاهرة</div>
                        </div>
                    </div>
                    <div className="sumrow"><div className="sumkey">التاريخ</div><div className="sumval">الأحد، 8 مارس 2026</div></div>
                    <div className="sumrow"><div className="sumkey">الوقت</div><div className="sumval">12:00 م — 1:00 م</div></div>
                    <div className="sumrow"><div className="sumkey">المدة</div><div className="sumval">ساعة واحدة</div></div>
                    <div className="sumrow" style={{ borderBottom: 'none' }}>
                        <div className="sumkey">الإجمالي</div>
                        <div className="sumval big">150 ج</div>
                    </div>
                </div>

                <div className="px-[20px]">
                    <div className="flex justify-between items-center mb-[10px]">
                        <div className="inp-lbl m-0">طريقة الدفع</div>
                    </div>
                    <div className="btn-ghost block text-center p-[10px] text-[12px] mt-[10px]">إضافة بطاقة</div>
                </div>

                <div className="infonote mt-[12px] mx-[20px] mb-0">
                    🔒 مدفوعاتك آمنة ومشفرة بتقنية SSL
                </div>

                <div className="h-[20px]"></div>
            </div>

            <div className="sticky">
                <div>
                    <div className="sp-lbl">الإجمالي للدفع</div>
                    <div className="sp-val">150 ج</div>
                </div>
                <div className="btn-cta">الدفع والحجز</div>
            </div>
        </Phone>
    );
}
