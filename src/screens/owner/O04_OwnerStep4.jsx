import React from 'react';
import { Phone, ProgressBar, Content, Column, Box, Label, Field, Button, TopNav } from '../../lib';

const days = [
  { label: 'السبت', on: true },
  { label: 'الأحد', on: true },
  { label: 'الاثنين', on: true },
  { label: 'الثلاثاء', on: true },
  { label: 'الأربعاء', on: true },
  { label: 'الخميس', on: true },
  { label: 'الجمعة', on: false },
];

export default function O04_OwnerStep4() {
  return (
    <Phone>
      <TopNav title="الجدول والسعر" />
      <ProgressBar step={4} total={4} />
      <Content>
        <Column className="p-[20px]" gap={20}>

          {/* Price */}
          <Box>
            <Label>سعر الساعة (ج.م)</Label>
            <Field>150</Field>
          </Box>

          {/* Peak price */}
          <Box>
            <Label>سعر الذروة (ج.م)</Label>
            <Field>200</Field>
          </Box>

          {/* Working hours — fixed: styled "إلى" separator */}
          <Box>
            <Label>ساعات العمل اليومية</Label>
            <Box className="flex gap-[10px] items-center">
              <Field className="flex-1">08:00 ص</Field>
              <Box className="cl-arrow text-[10px] flex-shrink-0">→</Box>
              <Field className="flex-1">02:00 ص</Field>
            </Box>
          </Box>

          {/* Days of week */}
          <Box>
            <Label className="mb-[10px]">أيام العمل</Label>
            <Column className="flex flex-col" gap={6}>
              {days.map(d => (
                <Box key={d.label} className={`cl-item${d.on ? '' : ' off'}`}>
                  <Box className={`checkbox${d.on ? ' on' : ''}`}></Box>
                  <Box className="cl-day">{d.label}</Box>
                  {d.on && (
                    <Box className="cl-times">
                      <Box className="cl-tf"></Box>
                      <Box className="cl-arrow">→</Box>
                      <Box className="cl-tf"></Box>
                    </Box>
                  )}
                </Box>
              ))}
            </Column>
          </Box>

          {/* Submission summary note */}
          <Box className="infonote">
            سيتم مراجعة ملعبك خلال 24-48 ساعة. ستصلك رسالة تأكيد بعد الموافقة.
          </Box>
        </Column>
      </Content>
      <Box className="sticky">
        <Button className="block text-center">إرسال للمراجعة</Button>
      </Box>
    </Phone>
  );
}
