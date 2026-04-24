import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O05_FieldPending() {
  return (
    <Phone>
      <div className="content">
        <div className="flex-1 flex flex-col justify-center items-center p-[40px] text-center h-full">
          <div className="w-[80px] h-[80px] bg-[var(--g200)] rounded-full mb-[20px] flex items-center justify-center text-[var(--g400)] text-[32px]">
            ⏳
          </div>
          <div className="text-[18px] font-bold mb-[8px]">
            طلبك قيد المراجعة
          </div>
          <div className="text-[14px] text-[var(--g500)] leading-[1.5]">
            شكراً لتسجيل ملعبك. سنقوم بمراجعة البيانات وتفعيل حسابك خلال 24
            ساعة.
          </div>
          <div className="btn-cta mt-[24px] w-full">
            العودة للرئيسية
          </div>
        </div>
      </div>
    </Phone>
  );
}
