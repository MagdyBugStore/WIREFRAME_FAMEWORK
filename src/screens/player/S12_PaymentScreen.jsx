import React from 'react';
import { Phone, TopNav, Content, Box, Column, Label, Field, Button } from '../../lib';

const payMethods = [
  { id: 'card', label: 'بطاقة بنكية', active: true },
  { id: 'vodafone', label: 'فودافون كاش' },
  { id: 'fawry', label: 'فوري' },
  { id: 'instapay', label: 'إنستاباي' },
  { id: 'cash', label: 'دفع عند الحضور' },
];

export default function S12_PaymentScreen() {
  return (
    <Phone>
      <TopNav title="الدفع" />

      <Content>
        {/* Amount + context — was missing context */}
        <Box className="bg-white px-[20px] py-[16px] border-b border-[var(--g200)]">
          <Box className="text-[9px] text-[var(--g400)] mb-[4px]" style={{ fontFamily: 'var(--mono)' }}>
            ملعب النجوم · الأحد 8 مارس، 12:00 م
          </Box>
          <Box className="text-[26px] font-bold text-[var(--g800)]" style={{ fontFamily: 'var(--mono)' }}>
            150 <span className="text-[14px] font-medium text-[var(--g500)]">ج.م</span>
          </Box>
        </Box>

        {/* Payment method selector */}
        <Box className="pt-[14px] px-[20px] pb-[10px]">
          <Label className="mb-[10px]">طريقة الدفع</Label>
          <Column className="flex flex-col" gap={8}>
            {payMethods.map(m => (
              <Box key={m.id} className={`pay-item${m.active ? ' on' : ''}`}>
                <Box className={`pay-radio${m.active ? ' on' : ''}`}></Box>
                <Box className="pay-icon"></Box>
                <Box className="pay-lbl">{m.label}</Box>
              </Box>
            ))}
          </Column>
        </Box>

        {/* Card form — shown when بطاقة بنكية is selected */}
        <Box className="mt-[4px] mx-[20px] mb-[14px] bg-[var(--g100)] border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
          <Box className="text-[9px] text-[var(--g400)] uppercase tracking-[0.08em] mb-[12px]" style={{ fontFamily: 'var(--mono)' }}>
            بيانات البطاقة
          </Box>

          <Box className="mb-[10px]">
            <Label>رقم البطاقة</Label>
            <Field className="flex items-center justify-between">
              <span>4242 4242 4242 4242</span>
              <Box className="w-[24px] h-[16px] bg-[var(--g300)] rounded-[3px]"></Box>
            </Field>
          </Box>

          {/* Expiry + CVV as a pair — fixed margin issue */}
          <Box className="flex gap-[12px] mb-[10px]">
            <Box className="flex-1">
              <Label>تاريخ الانتهاء</Label>
              <Field>12/28</Field>
            </Box>
            <Box className="flex-1">
              <Label>CVV</Label>
              <Field>•••</Field>
            </Box>
          </Box>

          <Box>
            <Label>اسم حامل البطاقة</Label>
            <Field>AHMED MOHAMED</Field>
          </Box>
        </Box>

        <Box className="infonote mx-[20px] mb-[14px] mt-0">
          🔒 مدفوعاتك آمنة ومشفرة بتقنية SSL
        </Box>
      </Content>

      <Box className="sticky">
        <Box>
          <Box className="sp-lbl">الإجمالي</Box>
          <Box className="sp-val">150 ج</Box>
        </Box>
        <Button>دفع 150 ج.م</Button>
      </Box>
    </Phone>
  );
}
