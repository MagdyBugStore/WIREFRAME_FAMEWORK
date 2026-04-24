import React from 'react';
import { Phone, TopNav, Content, Column, Box, Label, Field, Button } from '../../lib';

export default function S04_CompleteProfile() {
  return (
    <Phone>
      <TopNav title="إكمال ملفك الشخصي" />
      <Content>
        <Column className="pt-[24px] px-[20px] pb-0" gap={14}>

          <Box className="flex justify-center mb-[24px]">
            <Box className="relative">
              <Box className="av-xl"></Box>
              <Box className="absolute bottom-0 inset-inline-start-0 w-[24px] h-[24px] bg-[var(--g700)] rounded-full border-[2px] border-white flex items-center justify-center">
                <Box className="w-[10px] h-[10px] bg-[var(--g300)] rounded-[2px]"></Box>
              </Box>
            </Box>
          </Box>

          <Box className="mb-[14px]">
            <Label>الاسم الأول</Label>
            <Field>أحمد</Field>
          </Box>
          <Box className="mb-[14px]">
            <Label>الاسم الأخير</Label>
            <Field>محمد</Field>
          </Box>

          <Box className="mb-[24px]">
            <Label className="mb-[10px]">أنا</Label>
            <Box className="rcards">
              <Box className="rcard on">
                <Box className="rcard-icon"></Box>
                <Box className="rcard-lbl">لاعب</Box>
                <Box className="rcard-desc">احجز ملاعب وقيّم تجربتك</Box>
              </Box>
              <Box className="rcard">
                <Box className="rcard-icon"></Box>
                <Box className="rcard-lbl">صاحب ملعب</Box>
                <Box className="rcard-desc">أضف ملعبك وتابع الحجوزات</Box>
              </Box>
            </Box>
          </Box>

          <Button className="block text-center mb-[20px]">
            حفظ ومتابعة
          </Button>
        </Column>
      </Content>
    </Phone>
  );
}
