import React from 'react';
import { Phone, ProgressBar, Box, Button, Column, Content, Label, TopNav } from '../../lib';

const amenities = [
  { label: 'إضاءة', on: true },
  { label: 'موقف سيارات', on: true },
  { label: 'غرف تغيير ملابس', on: false },
  { label: 'كافيتريا', on: false },
  { label: 'دش', on: true },
  { label: 'مقاعد متفرجين', on: false },
];

export default function O02_OwnerStep2() {
  const [surface, setSurface] = React.useState('artificial');

  return (
    <Phone>
      <TopNav title="المواصفات" />
      <ProgressBar step={2} total={4} />
      <Content>
        <Column className="p-[20px]" gap={20}>

          {/* Surface */}
          <Box>
            <Label>نوع الأرضية</Label>
            <Box className="relative">
              <select
                className="inp-field w-full appearance-none pr-[34px]"
                value={surface}
                onChange={e => setSurface(e.target.value)}
              >
                <option value="artificial">عشب صناعي</option>
                <option value="natural">عشب طبيعي</option>
                <option value="concrete">اسمنت</option>
              </select>
              <Box className="chevron absolute top-1/2 -translate-y-1/2 right-[14px] pointer-events-none"></Box>
            </Box>
          </Box>

          {/* Field size */}
          <Box>
            <Label className="mb-[10px]">حجم الملعب</Label>
            <Box className="tcards">
              <Box className="tcard on">
                <Box className="tcard-img"></Box>
                <Box className="tcard-lbl">خماسي (5×5)</Box>
              </Box>
              <Box className="tcard">
                <Box className="tcard-img"></Box>
                <Box className="tcard-lbl">سباعي (7×7)</Box>
              </Box>
              <Box className="tcard">
                <Box className="tcard-img"></Box>
                <Box className="tcard-lbl">حادي عشر (11×11)</Box>
              </Box>
            </Box>
          </Box>

          {/* Amenities — fixed: checkbox pattern, not static tags */}
          <Box>
            <Label className="mb-[10px]">المرافق المتاحة</Label>
            <Column className="flex flex-col" gap={8}>
              {amenities.map(a => (
                <Box key={a.label} className={`cl-item${a.on ? '' : ' opacity-60'}`}>
                  <Box className={`checkbox${a.on ? ' on' : ''}`}></Box>
                  <Box className="cl-day">{a.label}</Box>
                </Box>
              ))}
            </Column>
          </Box>

        </Column>
      </Content>
      <Box className="sticky">
        <Button className="block text-center">التالي</Button>
      </Box>
    </Phone>
  );
}
