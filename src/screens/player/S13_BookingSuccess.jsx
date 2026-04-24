import React from 'react';
import { Phone, Content, Box, Button } from '../../lib';

const confetti = [
  { top: '10%', insetInlineStart: '8%', w: 8, h: 8, bg: 'var(--g600)', r: '2px', rotate: '30deg' },
  { top: '16%', insetInlineEnd: '12%', w: 6, h: 6, bg: 'var(--g500)', r: '50%', rotate: '0deg' },
  { top: '26%', insetInlineStart: '16%', w: 5, h: 14, bg: 'var(--g500)', r: '2px', rotate: '-18deg' },
  { top: '8%', insetInlineStart: '50%', w: 7, h: 7, bg: 'var(--g600)', r: '50%', rotate: '0deg' },
  { top: '22%', insetInlineEnd: '7%', w: 10, h: 5, bg: 'var(--g700)', r: '2px', rotate: '45deg' },
  { top: '34%', insetInlineStart: '4%', w: 6, h: 6, bg: 'var(--g600)', r: '50%', rotate: '0deg' },
  { top: '7%', insetInlineEnd: '30%', w: 5, h: 5, bg: 'var(--g500)', r: '2px', rotate: '20deg' },
  { top: '13%', insetInlineStart: '30%', w: 8, h: 4, bg: 'var(--g700)', r: '2px', rotate: '-10deg' },
];

export default function S13_BookingSuccess() {
  return (
    <Phone>
      <Content>
        <Box className="flex-1 bg-[var(--g100)] flex flex-col items-center pt-[50px] px-[24px] pb-[36px] relative overflow-hidden">
          {/* Confetti — higher contrast colors on --g100 bg */}
          <Box className="absolute inset-0 overflow-hidden pointer-events-none">
            {confetti.map((c, i) => (
              <Box key={i} style={{
                position: 'absolute', top: c.top, insetInlineStart: c.insetInlineStart, insetInlineEnd: c.insetInlineEnd,
                width: c.w, height: c.h, background: c.bg,
                borderRadius: c.r, transform: `rotate(${c.rotate})`,
              }}></Box>
            ))}
          </Box>

          <Box className="success-circle mb-[20px]">
            <Box className="success-inner">✓</Box>
          </Box>

          <Box className="text-[22px] font-bold text-[var(--g800)] mb-[6px] text-center">
            تم الحجز بنجاح!
          </Box>
          <Box className="text-[10px] text-[var(--g500)] text-center mb-[24px]" style={{ fontFamily: 'var(--mono)' }}>
            تم الدفع وتأكيد الحجز تلقائياً
          </Box>

          <Box className="ref-badge w-full mb-[16px]">
            <Box>
              <Box className="text-[9px] text-[var(--g400)] mb-[3px]" style={{ fontFamily: 'var(--mono)' }}>رقم المرجع</Box>
              <Box className="ref-val">ML-4829</Box>
            </Box>
            <Box className="ref-copy">نسخ</Box>
          </Box>

          <Box className="sumcard w-full mb-[28px]">
            <Box className="sumrow"><Box className="sumkey">الملعب</Box><Box className="sumval">ملعب النجوم</Box></Box>
            <Box className="sumrow"><Box className="sumkey">التاريخ</Box><Box className="sumval">8 مارس 2026</Box></Box>
            <Box className="sumrow"><Box className="sumkey">الوقت</Box><Box className="sumval">12:00 م — 1:00 م</Box></Box>
            <Box className="sumrow" style={{ borderBottom: 'none' }}><Box className="sumkey">السعر</Box><Box className="sumval big">150 ج</Box></Box>
          </Box>

          {/* Fixed: CTA (primary action) first, ghost second and slightly smaller */}
          <Box className="w-full flex flex-col gap-[10px] mt-auto">
            <Button className="block text-center p-[13px]">الرئيسية</Button>
            <Button variant="ghost" className="sm block text-center p-[10px]">شوف تفاصيل الحجز</Button>
          </Box>
        </Box>
      </Content>
    </Phone>
  );
}
