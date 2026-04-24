import React from 'react';
import { Phone, ProgressBar, TopNav, Content, Box, Button } from '../../lib';

export default function O03_OwnerStep3() {
  return (
    <Phone>
      <TopNav title="صور الملعب" />
      <ProgressBar step={3} total={4} />
      <Content>
        <Box style={{ padding: '20px' }}>
          <Box className="infonote" style={{ marginBottom: '16px' }}>
            أضف من 3 إلى 10 صور واضحة للملعب. الصورة الأولى ستكون الصورة الرئيسية.
          </Box>

          {/* Upload zone */}
          <Box className="upzone" style={{ marginBottom: '16px' }}>
            <Box style={{ width: '44px', height: '44px', background: 'var(--g400)', borderRadius: '50%', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', color: '#fff' }}>+</Box>
            <Box className="upzone-text">اضغط لإضافة صور</Box>
            <Box className="upzone-sub">JPG, PNG — حجم أقصى 5MB لكل صورة</Box>
          </Box>

          {/* Preview thumbnails */}
          <Box className="pgrid3">
            <Box className="pthumb">
              <Box className="pthumb-badge">رئيسية</Box>
            </Box>
            <Box className="pthumb"></Box>
            <Box className="pthumb"></Box>
          </Box>
        </Box>
      </Content>
      <Box className="sticky">
        <Button className="block text-center">التالي</Button>
      </Box>
    </Phone>
  );
}
