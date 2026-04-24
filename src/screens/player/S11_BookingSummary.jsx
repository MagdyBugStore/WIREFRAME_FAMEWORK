import React from 'react';
import { Phone, TopNav, Content, Box, Label, Button } from '../../lib';

export default function S11_BookingSummary() {
  return (
    <Phone>
      <TopNav title="مراجعة الحجز" />

      <Content>
        {/* Booking details card */}
        <Box className="sumcard mt-[14px] mx-[20px]">
          {/* Field mini card — thumbnail 56px (was 40px, too small) */}
          <Box className="py-[12px] px-[14px] border-b border-[var(--g200)] flex items-center gap-[12px]">
            <Box className="w-[56px] h-[56px] bg-[var(--g200)] rounded-[8px] flex-shrink-0 flex items-center justify-center text-[7px] text-[var(--g400)] text-center" style={{ fontFamily: 'var(--mono)' }}>
              [Content<br />Image]
            </Box>
            <Box>
              <Box className="text-[14px] font-semibold text-[var(--g800)]">ملعب النجوم</Box>
              <Box className="text-[9px] text-[var(--g500)] mt-[2px]" style={{ fontFamily: 'var(--mono)' }}>مدينة نصر، القاهرة</Box>
            </Box>
          </Box>
          <Box className="sumrow"><Box className="sumkey">التاريخ</Box><Box className="sumval">الأحد، 8 مارس 2026</Box></Box>
          <Box className="sumrow"><Box className="sumkey">الوقت</Box><Box className="sumval">12:00 م — 1:00 م</Box></Box>
          <Box className="sumrow"><Box className="sumkey">المدة</Box><Box className="sumval">ساعة واحدة</Box></Box>
          <Box className="sumrow" style={{ borderBottom: 'none' }}>
            <Box className="sumkey">الإجمالي</Box>
            <Box className="sumval big">150 ج</Box>
          </Box>
        </Box>

        {/* Payment method — with label + change link */}
        <Box className="px-[20px]">
          <Box className="flex justify-between items-center mb-[10px]">
            <Label className="m-0">طريقة الدفع</Label>
            <Box className="text-[9px] text-[var(--g600)] underline" style={{ fontFamily: 'var(--mono)' }}>تغيير</Box>
          </Box>
          <Box className="pay-item on">
            <Box className="pay-radio on"></Box>
            <Box className="pay-icon"></Box>
            <Box className="pay-lbl">بطاقة بنكية •••• 4242</Box>
          </Box>
          <Button variant="ghost" className="block text-center p-[10px] text-[12px] mt-[10px]">إضافة بطاقة</Button>
        </Box>

        <Box className="infonote mt-[12px] mx-[20px] mb-0">
          🔒 مدفوعاتك آمنة ومشفرة بتقنية SSL
        </Box>

        <Box className="h-[20px]"></Box>
      </Content>

      <Box className="sticky">
        <Box>
          <Box className="sp-lbl">الإجمالي للدفع</Box>
          <Box className="sp-val">150 ج</Box>
        </Box>
        <Button>الدفع والحجز</Button>
      </Box>
    </Phone>
  );
}
