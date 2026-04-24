import React from 'react';
import { Phone, BottomNav, Content, Box } from '../../lib';

export default function S18_ProfileScreen() {
  return (
    <Phone>
      <Content>
        {/* Header */}
        <Box className="white-block py-[16px] px-[20px]">
          <Box className="text-[18px] font-bold text-[var(--g800)]">حسابي</Box>
        </Box>

        {/* Avatar + name */}
        <Box className="bg-white p-[20px] border-b border-[var(--g200)] flex items-center gap-[16px]">
          <Box className="av-lg"></Box>
          <Box className="flex-1">
            <Box className="text-[17px] font-semibold text-[var(--g800)]">أحمد محمد</Box>
            <Box className="text-[10px] text-[var(--g500)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>+20 100 000 0000</Box>
          </Box>
        </Box>

        {/* Stats row */}
        <Box className="grid grid-cols-3 bg-white border-b border-[var(--g200)]">
          {[['48', 'حجز'], ['12', 'مفضلة'], ['4.9', 'تقييمي']].map(([val, lbl]) => (
            <Box key={lbl} className="py-[16px] px-[8px] text-center [border-inline-start:1px_solid_var(--g100)]">
              <Box className="text-[18px] font-bold text-[var(--g800)]" style={{ fontFamily: 'var(--mono)' }}>{val}</Box>
              <Box className="text-[8px] text-[var(--g400)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>{lbl}</Box>
            </Box>
          ))}
        </Box>

        {/* Menu */}
        <Box className="pt-[14px] px-[20px] pb-0 flex flex-col gap-[12px]">
          <Box className="menu-sec">
            <Box className="menu-sec-lbl">الحساب</Box>
            <Box className="menu-item"><Box className="menu-item-lbl">تعديل البيانات</Box><Box className="chevron"></Box></Box>
            <Box className="menu-item"><Box className="menu-item-lbl">الملاعب المفضلة</Box><Box className="chevron"></Box></Box>
            <Box className="menu-item"><Box className="menu-item-lbl">الإشعارات</Box><Box className="chevron"></Box></Box>
          </Box>
          <Box className="menu-sec">
            <Box className="menu-sec-lbl">أخرى</Box>
            <Box className="menu-item"><Box className="menu-item-lbl">الدعم والمساعدة</Box><Box className="chevron"></Box></Box>
            <Box className="menu-item"><Box className="menu-item-lbl">سياسة الخصوصية</Box><Box className="chevron"></Box></Box>
            <Box className="menu-item"><Box className="menu-item-lbl danger">تسجيل الخروج</Box></Box>
          </Box>
        </Box>
      </Content>
      <BottomNav activeIndex={3} variant="player" />
    </Phone>
  );
}
