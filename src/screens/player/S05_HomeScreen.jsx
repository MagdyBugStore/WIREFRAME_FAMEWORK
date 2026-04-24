import React from 'react';
import { Phone, BottomNav, FCard, Box, Content, Text } from '../../lib';

export default function S05_HomeScreen() {
  return (
    <Phone>
      <Content>
        <Box className="bg-white pb-[14px] border-b border-[var(--g200)]">
          <Box className="greet">
            <Box>
              <Text className="greet-sub">الأحد، 8 مارس 2026</Text>
              <Text className="greet-name">أهلاً، أحمد 👋</Text>
            </Box>
            <Box className="av-sm">
              [Profile
              <br />
              Image]
            </Box>
          </Box>
          <Box className="px-[20px]">
            <Box className="search">
              <Box className="search-circle"></Box>
              <Box className="search-line"></Box>
            </Box>
          </Box>
        </Box>

        <Box className="pt-[14px] px-[20px] pb-0">
          <Box className="banner">
            <Box className="bnr-top">
              <Box>
                <Text className="bnr-lbl">الحجز القادم</Text>
                <Text className="bnr-title">ملعب النجوم</Text>
                <Text className="bnr-time">اليوم، 8:00 م — 9:00 م</Text>
              </Box>
            </Box>
            <Box className="bnr-actions">
              <Box className="flex-[2] p-[9px] rounded-[var(--rsm)] border-[1.5px] border-[var(--g600)] bg-[var(--g700)] text-white text-[10px] font-semibold text-center">
                تفاصيل
              </Box>
              <Box className="flex-[1] p-[9px] rounded-[var(--rsm)] text-[10px] text-[var(--g400)] text-center">
                إلغاء
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className="pt-[14px] px-[20px] pb-[12px]">
          <Box className="chips">
            <Box className="chip on">الكل</Box>
            <Box className="chip">مدينة نصر</Box>
            <Box className="chip">التجمع</Box>
            <Box className="chip">المعادي</Box>
            <Box className="chip">هليوبوليس</Box>
          </Box>
        </Box>

        <Box className="sechdr">
          <Text className="sechdr-t">ملاعب قريبة منك</Text>
          <Text className="sechdr-l">شوف الكل</Text>
        </Box>

        <FCard name="ملعب النجوم" price="150 ج/ساعة" rating="4.8" address="مدينة نصر، القاهرة" format="5×5" />
        <FCard name="ملعب الأبطال" price="120 ج/ساعة" rating="4.5" imgBg="var(--g300)" address="التجمع، القاهرة" format="6×6" />

        <Box className="sp-lg"></Box>
      </Content>
      <BottomNav activeIndex={0} variant="player" />
    </Phone>
  );
}
