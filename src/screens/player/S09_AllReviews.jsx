import React from 'react';
import { Phone, Content, TopNav, Box } from '../../lib';

const reviews = [
  { name: 'أحمد محمد', stars: 5, time: 'منذ يومين', text: 'ملعب ممتاز وأرضية جيدة جداً. الخدمات ممتازة وموظفين محترمين.' },
  { name: 'كريم علي', stars: 4, time: 'منذ أسبوع', text: 'المكان جيد ولكن الإضاءة تحتاج تحسين في الزاوية الشمالية.' },
  { name: 'محمد سامي', stars: 5, time: 'منذ أسبوعين', text: 'من أفضل الملاعب في المنطقة. أنصح به بشدة.' },
];

export default function S09_AllReviews() {
  return (
    <Phone>
      <TopNav title="التقييمات" />
      <Content>
        {/* Rating summary */}
        <Box className="bg-white p-[20px] border-b border-[var(--g200)] flex gap-[20px] items-center">
          <Box className="text-center">
            <Box className="text-[36px] font-bold text-[var(--g800)] leading-none" style={{ fontFamily: 'var(--mono)' }}>4.8</Box>
            <Box className="stars justify-center mt-[6px]">
              {[1,2,3,4,5].map(i => <div key={i} className={`star${i <= 4 ? ' on' : ''}`}></div>)}
            </Box>
            <Box className="text-[9px] text-[var(--g400)] mt-[4px]" style={{ fontFamily: 'var(--mono)' }}>124 تقييم</Box>
          </Box>
          <Box className="flex-1">
            {[5,4,3,2,1].map((n, i) => (
              <Box key={n} className="rating-bar-row">
                <Box className="rating-bar-lbl">{n}</Box>
                <Box className="rating-bar-bg">
                  <Box className="rating-bar-fill" style={{ width: ['78%','14%','5%','2%','1%'][i] }}></Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Review list */}
        <Box className="py-[14px]">
          {reviews.map((r, i) => (
            <Box key={i} className="review">
              <Box className="review-top">
                <Box className="review-av">[Avatar]</Box>
                <Box className="flex-1">
                  <Box className="text-[12px] font-semibold text-[var(--g800)]">{r.name}</Box>
                  <Box className="stars mt-[3px]">
                    {[1,2,3,4,5].map(s => <div key={s} className={`star${s <= r.stars ? ' on' : ''}`}></div>)}
                  </Box>
                </Box>
                <Box className="text-[8px] text-[var(--g400)]" style={{ fontFamily: 'var(--mono)' }}>{r.time}</Box>
              </Box>
              <Box className="text-[12px] text-[var(--g600)] leading-[1.6]">{r.text}</Box>
            </Box>
          ))}
        </Box>
      </Content>
    </Phone>
  );
}
