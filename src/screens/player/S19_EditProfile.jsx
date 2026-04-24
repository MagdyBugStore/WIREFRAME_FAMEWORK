import React from 'react';
import { Phone, TopNav, Content, Column, Box, Label, Field, Button } from '../../lib';

export default function S19_EditProfile() {
  return (
    <Phone>
      <TopNav title="تعديل البيانات" right={<span className="text-[10px] text-[var(--g600)] underline" style={{ fontFamily: 'var(--mono)' }}>حفظ</span>} />
      <Content>
        <Column className="pt-[24px] px-[20px] pb-0" gap={14}>
          {/* Avatar with edit overlay */}
          <Box className="flex justify-center mb-[28px]">
            <Box className="relative">
              <Box className="av-xl"></Box>
              <Box className="absolute bottom-0 left-0 w-[26px] h-[26px] bg-[var(--g700)] rounded-full border-[2.5px] border-white flex items-center justify-center text-[13px] text-white" style={{ fontFamily: 'var(--mono)' }}>+</Box>
            </Box>
          </Box>

          <Column gap={14}>
            <Box>
              <Label>الاسم الأول</Label>
              <Field>أحمد</Field>
            </Box>
            <Box>
              <Label>الاسم الأخير</Label>
              <Field>محمد</Field>
            </Box>
            <Box>
              <Label>رقم الهاتف</Label>
              <Field className="text-[var(--g400)]">01000000000 — غير قابل للتعديل</Field>
            </Box>
          </Column>

          <Button className="block text-center mt-[28px] mb-[20px]">
            حفظ التغييرات
          </Button>
        </Column>
      </Content>
    </Phone>
  );
}
