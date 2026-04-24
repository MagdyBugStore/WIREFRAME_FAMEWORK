import React from 'react';
import { Phone, BottomNav, TopNav, Content, Column, Box, Label, Field } from '../../lib';

export default function O14_OwnerSupport() {
  return (
    <Phone>
      <TopNav title="الدعم والمساعدة" />

      <Content>
        <Column className="px-[20px] pt-[14px]" gap={12}>
          <Box className="menu-sec">
            <Box className="menu-sec-lbl">الأسئلة الشائعة</Box>
            <Box className="menu-item">
              <Box className="menu-item-lbl">إزاي أعدل مواعيد الملعب؟</Box>
              <Box className="chevron"></Box>
            </Box>
            <Box className="menu-item">
              <Box className="menu-item-lbl">إزاي ألغى أو أرفض حجز؟</Box>
              <Box className="chevron"></Box>
            </Box>
            <Box className="menu-item">
              <Box className="menu-item-lbl">متى بيتم تحويل الأرباح؟</Box>
              <Box className="chevron"></Box>
            </Box>
          </Box>

          <Box className="menu-sec">
            <Box className="menu-sec-lbl">تواصل معنا</Box>
            <Box className="menu-item">
              <Box className="menu-item-lbl">واتساب</Box>
              <Box className="chevron"></Box>
            </Box>
            <Box className="menu-item">
              <Box className="menu-item-lbl">مكالمة هاتفية</Box>
              <Box className="chevron"></Box>
            </Box>
            <Box className="menu-item">
              <Box className="menu-item-lbl">البريد الإلكتروني</Box>
              <Box className="chevron"></Box>
            </Box>
          </Box>

          <Box className="bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
            <Label>رقم الطلب</Label>
            <Field className="font-[var(--mono)] text-[11px]">SUP-0219</Field>
            <Box className="text-[10px] text-[var(--g500)] mt-[8px]" style={{ fontFamily: 'var(--mono)' }}>
              استخدم رقم الطلب عند التواصل مع الدعم
            </Box>
          </Box>
        </Column>
      </Content>

      <BottomNav activeIndex={3} variant="owner" />
    </Phone>
  );
}
