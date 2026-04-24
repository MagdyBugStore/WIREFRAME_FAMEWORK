import React from 'react';
import { Phone, BottomNav, FCard, Content, Box, Text } from '../../lib';

export default function S06_SearchExplore() {
  return (
    <Phone>
      <Content>

        <Box className="bg-white border-b border-[var(--g200)] flex-shrink-0">
          <Box className="pt-[12px] px-[20px] pb-[10px]">
            <Box className="search focused">
              <Box className="search-circle"></Box>
              <Box className="search-line" style={{ background: 'var(--g500)', width: '55%' }}></Box>
              <Box className="search-cursor"></Box>
            </Box>
          </Box>
          <Box className="px-[20px] pb-[12px]">
            <Box className="chips">
              <Box className="chip on">الكل</Box>
              <Box className="chip">كرة قدم</Box>
              <Box className="chip">بادل</Box>
              <Box className="chip">تنس</Box>
              <Box className="chip">سلة</Box>
              <Box className="w-[34px] h-[32px] flex-shrink-0 bg-[var(--g700)] rounded-[8px] flex flex-col items-center justify-center gap-[3px]">
                <Box className="w-[13px] h-[2px] bg-white rounded-[1px]"></Box>
                <Box className="w-[9px] h-[2px] bg-white rounded-[1px]"></Box>
              </Box>
            </Box>
          </Box>
          <Text className="px-[20px] pb-[10px]" style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--g500)' }}>
            87 ملعب قريب منك
          </Text>
        </Box>

        <Box className="pt-[12px]">
          <FCard name="ملعب النجوم" price="150 ج/ساعة" rating="4.8" address="مدينة نصر، القاهرة" format="5×5" />
          <FCard name="ملعب الهدف" price="200 ج/ساعة" rating="4.5" imgBg="var(--g300)" address="المعادي، القاهرة" format="6×6" />
          <FCard name="ملعب الأبطال" price="120 ج/ساعة" rating="4.6" imgBg="var(--g250,#ddd)" address="الشيخ زايد، الجيزة" format="11×11" />
        </Box>

        <Box className="sp-lg"></Box>
      </Content>
      <BottomNav activeIndex={1} variant="player" />
    </Phone>
  );
}
