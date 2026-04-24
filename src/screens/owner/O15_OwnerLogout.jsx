import React from 'react';
import Phone from '../../components/ui/Phone';

export default function O15_OwnerLogout() {
  return (
    <Phone>
      <div className="content relative bg-[var(--g100)]">
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-[20px]">
          <div className="w-full bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <div className="py-[14px]">
              <div className="text-[12px] font-semibold text-[var(--g800)]">هل تريد تسجيل الخروج؟</div>
              <div className="text-[10px] text-[var(--g500)] mt-[6px]" style={{ fontFamily: 'var(--mono)' }}>
                ستحتاج لتسجيل الدخول مرة أخرى للوصول لحسابك
              </div>
            </div>

            <div className="mt-[10px] flex flex-col gap-[8px]">
              <button
                type="button"
                className="btn-cta block text-center"
                onClick={() => { window.location.hash = ''; }}
                style={{ outline: 'none', border: 'none', appearance: 'none', WebkitAppearance: 'none' }}
              >
                تأكيد تسجيل الخروج
              </button>
              <button
                type="button"
                className="btn-danger block text-center"
                onClick={() => { window.location.hash = 'O12'; }}
                style={{ outline: 'none', border: 'none', background: 'transparent', appearance: 'none', WebkitAppearance: 'none' }}
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      </div>
    </Phone>
  );
}
