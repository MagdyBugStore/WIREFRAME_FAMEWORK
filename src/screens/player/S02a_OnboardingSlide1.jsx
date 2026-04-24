import React from 'react';
import Phone from '../../components/ui/Phone';

export default function S02a_OnboardingSlide1() {
  return (
    <Phone showStatusBar={false}>
      <div
        className="content relative bg-[#111] min-h-full overflow-hidden"
        dir="rtl"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.75) 100%)',
          }}
        ></div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(1200px 600px at 50% 85%, rgba(255,255,255,0.08), transparent 70%)',
          }}
        ></div>

        <div className="absolute top-4 left-5 right-5 flex items-center justify-end text-white">
          <div
            className="text-[11px] underline opacity-90 cursor-pointer w-[50px]"
            style={{ fontFamily: 'var(--mono)' }}
          >
            <div className="tl h11 w100"></div>
          </div>
        </div>

        <div className="absolute left-5 right-5 bottom-[100px]">
          <div className="mb-2 text-right">
            <div className="tl h14 w70 ml-auto"></div>
          </div>
          <div className="text-right">
            <div className="tl h11 w90 ml-auto"></div>
            <div className="tl h11 w70 ml-auto"></div>
          </div>
        </div>

        <div className="absolute right-6 bottom-[30px] flex flex-row-reverse gap-[6px] items-center">
          <div className="w-[6px] h-[6px] rounded-full bg-[var(--g800)]"></div>
          <div className="w-[6px] h-[6px] rounded-full bg-[var(--g300)]"></div>
          <div className="w-[6px] h-[6px] rounded-full bg-[var(--g300)]"></div>
        </div>

        <div className="absolute left-6 bottom-[18px] w-14 h-14 bg-[var(--g800)] rounded-full flex items-center justify-center shadow-[0_10px_24px_rgba(0,0,0,0.35)] text-white text-[22px] font-bold">
          ←
        </div>
      </div>
    </Phone>
  );
}
