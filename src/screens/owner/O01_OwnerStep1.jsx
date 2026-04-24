import React from 'react';
import { Phone, ProgressBar, Box, Button, Column, Content, Field, Label, TopNav } from '../../lib';

export default function O01_OwnerStep1() {
  return (
    <Phone>
      <TopNav title="بيانات الملعب" />
      <ProgressBar step={1} total={4} />
      <Content>
        <Column style={{ padding: '20px', gap: '14px' }}>
          <Box>
            <Label>اسم الملعب</Label>
            <Field>ملعب النجوم</Field>
          </Box>
          <Box>
            <Label>رقم الهاتف</Label>
            <Field>+20 100 000 0000</Field>
          </Box>
          <Box>
            <Label>المدينة</Label>
            <Field>القاهرة</Field>
          </Box>
          <Box>
            <Label>العنوان بالتفصيل</Label>
            <Field>مدينة نصر، شارع عباس العقاد</Field>
          </Box>
        </Column>
      </Content>
      <Box className="sticky">
        <Button className="block text-center">التالي</Button>
      </Box>
    </Phone>
  );
}
