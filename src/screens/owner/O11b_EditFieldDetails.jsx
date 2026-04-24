import React from 'react';
import { Phone, TopNav, Content, Box, Button } from '../../lib';

export default function O11b_EditFieldDetails() {
  return (
    <Phone>
      <Content style={{ paddingBottom: '70px' }}>
        <TopNav
          title="تعديل الملعب"
          right={
            <span
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '11px',
                color: 'var(--g600)',
                fontWeight: 600,
              }}
            >
              حفظ
            </span>
          }
        />

        {/* Photo edit */}
        <Box
          style={{
            background: '#fff',
            padding: '14px 20px',
            borderBottom: '1px solid var(--g200)',
          }}
        >
          <Box
            style={{
              fontFamily: 'var(--mono)',
              fontSize: '9px',
              color: 'var(--g400)',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            صور الملعب
          </Box>
          <Box className="pgrid3">
            <Box className="pthumb" style={{ background: 'var(--g300)' }}>
              <Box className="pthumb-badge">رئيسية</Box>
            </Box>
            <Box className="pthumb" style={{ background: 'var(--g400)' }}></Box>
            <Box className="pthumb" style={{ background: 'var(--g300)' }}></Box>
            <Box
              className="pthumb"
              style={{ background: 'var(--g350,#c8c8c4)' }}
            ></Box>
            <Box
              style={{
                aspectRatio: 1,
                background: 'transparent',
                borderRadius: 'var(--rsm)',
                border: '1.5px dashed var(--g300)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--mono)',
                fontSize: '9px',
                color: 'var(--g400)',
              }}
            >
              + إضافة
            </Box>
          </Box>
        </Box>

        {/* Basic info */}
        <Box style={{ background: 'var(--g100)', padding: '12px 0 0' }}>
          <Box style={{ padding: '0 20px 12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Box className="ff">
              <Box className="ff-lbl">اسم الملعب</Box>
              <Box
                style={{
                  height: '12px',
                  background: 'var(--g300)',
                  borderRadius: '5px',
                  width: '70%',
                }}
              ></Box>
            </Box>
            <Box className="ff">
              <Box className="ff-lbl">رقم التليفون</Box>
              <Box
                style={{
                  height: '12px',
                  background: 'var(--g200)',
                  borderRadius: '5px',
                  width: '52%',
                }}
              ></Box>
            </Box>
            <Box className="ff">
              <Box className="ff-lbl">الوصف</Box>
              <Box
                style={{
                  height: '12px',
                  background: 'var(--g200)',
                  borderRadius: '5px',
                  width: '85%',
                  marginBottom: '4px',
                }}
              ></Box>
              <Box
                style={{
                  height: '9px',
                  background: 'var(--g200)',
                  borderRadius: '5px',
                  width: '65%',
                }}
              ></Box>
            </Box>
          </Box>
          <Box
            style={{
              padding: '8px 20px 8px',
              fontFamily: 'var(--mono)',
              fontSize: '9px',
              color: 'var(--g400)',
              textTransform: 'uppercase',
              letterSpacing: '.08em',
            }}
          >
            نوع الأرضية
          </Box>
          <Box style={{ display: 'flex', gap: '9px', padding: '0 20px 14px' }}>
            <Box className="tcard on" style={{ flex: 1 }}>
              <Box className="tcard-img"></Box>
              <Box className="tcard-lbl">عشب صناعي</Box>
            </Box>
            <Box className="tcard" style={{ flex: 1 }}>
              <Box className="tcard-img"></Box>
              <Box className="tcard-lbl">طبيعي</Box>
            </Box>
            <Box className="tcard" style={{ flex: 1 }}>
              <Box className="tcard-img"></Box>
              <Box className="tcard-lbl">اسمنت</Box>
            </Box>
          </Box>
          <Box
            style={{
              padding: '0 20px 8px',
              fontFamily: 'var(--mono)',
              fontSize: '9px',
              color: 'var(--g400)',
              textTransform: 'uppercase',
              letterSpacing: '.08em',
            }}
          >
            المرافق
          </Box>
          <Box
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px',
              padding: '0 20px 14px',
            }}
          >
            <Box
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#fff',
                border: '1px solid var(--g200)',
                borderRadius: 'var(--rsm)',
                padding: '10px 12px',
              }}
            >
              <Box className="checkbox on"></Box>
              <Box style={{ fontSize: '12px', color: 'var(--g700)' }}>
                مسقوف
              </Box>
            </Box>
            <Box
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#fff',
                border: '1px solid var(--g200)',
                borderRadius: 'var(--rsm)',
                padding: '10px 12px',
              }}
            >
              <Box className="checkbox on"></Box>
              <Box style={{ fontSize: '12px', color: 'var(--g700)' }}>
                إضاءة
              </Box>
            </Box>
            <Box
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#fff',
                border: '1px solid var(--g200)',
                borderRadius: 'var(--rsm)',
                padding: '10px 12px',
              }}
            >
              <Box className="checkbox on"></Box>
              <Box style={{ fontSize: '12px', color: 'var(--g700)' }}>
                كافيه
              </Box>
            </Box>
            <Box
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#fff',
                border: '1px solid var(--g200)',
                borderRadius: 'var(--rsm)',
                padding: '10px 12px',
              }}
            >
              <Box className="checkbox"></Box>
              <Box style={{ fontSize: '12px', color: 'var(--g500)' }}>
                جراج
              </Box>
            </Box>
          </Box>
        </Box>
        <Box style={{ height: '20px' }}></Box>
      </Content>
      <Box className="sticky">
        <Button>حفظ التغييرات</Button>
      </Box>
      <Box className="bnav">
        <Box className="bni">
          <Box className="bni-bar"></Box>
          <Box className="bni-dot"></Box>
          <Box className="bni-lbl">الرئيسية</Box>
        </Box>
        <Box className="bni">
          <Box className="bni-bar"></Box>
          <Box className="bni-dot"></Box>
          <Box className="bni-lbl">التقويم</Box>
        </Box>
        <Box className="bni">
          <Box className="bni-bar"></Box>
          <Box className="bni-dot"></Box>
          <Box className="bni-lbl">الحجوزات</Box>
        </Box>
        <Box className="bni on">
          <Box className="bni-bar on"></Box>
          <Box className="bni-dot"></Box>
          <Box className="bni-lbl on">الإعدادات</Box>
        </Box>
      </Box>
    </Phone>
  );
}
