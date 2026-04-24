import React from 'react';
import { Phone, BottomNav, Content, Box, TopNav, Button } from '../../lib';

export default function O12_OwnerSettings() {
  const activeId = window.location.hash.replace('#', '');
  const showLogoutModal = activeId === 'O15';

  const closeLogoutModal = () => { window.location.hash = 'O12'; };
  const confirmLogout = () => { window.location.hash = ''; };

  return (
    <Phone>
      <Box className="relative flex-1 flex flex-col">
        <TopNav title="الإعدادات" />
        <Content>
          <Box style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Box className="menu-sec">
              <Box className="menu-sec-lbl">الملعب</Box>
              <button
                type="button"
                className="menu-item w-full text-right"
                onClick={() => { window.location.hash = 'O11b'; }}
                style={{ background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
              >
                <Box className="menu-item-lbl">تعديل بيانات الملعب</Box>
                <Box className="chevron"></Box>
              </button>
              <button
                type="button"
                className="menu-item w-full text-right"
                onClick={() => { window.location.hash = 'O11b'; }}
                style={{ background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
              >
                <Box className="menu-item-lbl">إدارة الصور</Box>
                <Box className="chevron"></Box>
              </button>
            </Box>

            <Box className="menu-sec">
              <Box className="menu-sec-lbl">الإدارة</Box>
              <Box className="menu-item">
                <Box className="menu-item-lbl">إشعارات الحجوزات الجديدة</Box>
                <Box className="toggle"></Box>
              </Box>
            </Box>

            <Box className="menu-sec">
              <Box className="menu-sec-lbl">الحساب</Box>
              <button
                type="button"
                className="menu-item w-full text-right"
                onClick={() => { window.location.hash = 'O14'; }}
                style={{ background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
              >
                <Box className="menu-item-lbl">الدعم والمساعدة</Box>
                <Box className="chevron"></Box>
              </button>
              <button
                type="button"
                className="menu-item w-full text-right"
                onClick={() => { window.location.hash = 'O15'; }}
                style={{ background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
              >
                <Box className="menu-item-lbl danger">تسجيل الخروج</Box>
              </button>
            </Box>
          </Box>
        </Content>
        <BottomNav activeIndex={3} variant="owner" />

        {showLogoutModal && (
          <Box
            className="absolute inset-0 z-50 bg-black/30 flex items-end justify-center p-[20px]"
            onClick={closeLogoutModal}
            role="presentation"
          >
            <Box
              className="w-full"
              onClick={(e) => e.stopPropagation()}
              role="presentation"
            >
              <Box className="bg-white border border-[var(--g200)] rounded-[var(--rmd)] p-[14px]">
                <Box className="text-[12px] font-semibold text-[var(--g800)]">هل تريد تسجيل الخروج؟</Box>
                <Box className="text-[10px] text-[var(--g500)] mt-[6px]" style={{ fontFamily: 'var(--mono)' }}>
                  ستحتاج لتسجيل الدخول مرة أخرى للوصول لحسابك
                </Box>
              </Box>

              <Box className="mt-[10px] flex flex-col gap-[8px]">
                <Button
                  className="block text-center"
                  onClick={confirmLogout}
                >
                  تأكيد تسجيل الخروج
                </Button>
                <Button
                  variant="danger"
                  className="block text-center"
                  onClick={closeLogoutModal}
                >
                  إلغاء
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Phone>
  );
}
