import React from 'react';
import '../src/styles/index.css';

import {
  BoardLayout,
  Button,
  Column,
  Content,
  Divider,
  FCard,
  Field,
  Label,
  Phone,
  ProgressBar,
  Row,
  ScreenGrid,
  ScreenTile,
  Section,
  SkeletonBlock,
  SkeletonLine,
  Spacer,
  Text,
  TopNav,
  BottomNav,
  Stack,
  Positioned,
  Box,
  WebApp,
} from './lib';

function DemoWidgets() {
  return (
    <Phone>
      <TopNav title="Widgets" />
      <ProgressBar step={2} total={4} />
      <Content>
        <Column style={{ padding: 20, gap: 14 }}>
          <Box>
            <Label>Label</Label>
            <Field>Field</Field>
          </Box>
          <Box>
            <Label>Dropdown</Label>
            <Field as="select" defaultValue="a">
              <option value="a">Option A</option>
              <option value="b">Option B</option>
            </Field>
          </Box>
          <Divider />
          <Row justify="between">
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button>CTA</Button>
          </Row>
        </Column>
      </Content>
    </Phone>
  );
}

function DemoLayout() {
  return (
    <Phone>
      <TopNav title="Layout" right={<Icon />} />
      <Content>
        <Column style={{ padding: 20, gap: 12 }}>
          <Text className="text-[10px] text-[var(--g500)]" style={{ fontFamily: 'var(--mono)' }}>
            Mobile layout primitives (Phone / TopNav / Content / BottomNav)
          </Text>
          <FCard name="Card" price="150" rating="4.8" address="Address" format="5×5" />
          <FCard name="Card" price="200" rating="4.5" address="Address" format="6×6" />
          <Spacer size={20} />
        </Column>
      </Content>
      <BottomNav variant="player" activeIndex={1} />
    </Phone>
  );
}

function DemoStack() {
  return (
    <Phone>
      <TopNav title="Stack" />
      <Content>
        <Column style={{ padding: 20, gap: 12 }}>
          <Stack className="w-full h-[140px] bg-white border border-[var(--g200)] rounded-[var(--rmd)] overflow-hidden">
            <Positioned top={12} style={{ insetInlineStart: 12 }}>
              <Box className="px-[10px] py-[6px] rounded-[8px] bg-[var(--g800)] text-white text-[10px]" style={{ fontFamily: 'var(--mono)' }}>
                Badge
              </Box>
            </Positioned>
            <Positioned bottom={12} style={{ insetInlineEnd: 12 }}>
              <Button variant="ghost" className="text-[11px]">
                Action
              </Button>
            </Positioned>
          </Stack>
        </Column>
      </Content>
    </Phone>
  );
}

function DemoSkeletons() {
  return (
    <Phone>
      <TopNav title="Skeletons" />
      <Content>
        <Column style={{ padding: 20, gap: 10 }}>
          <SkeletonLine style={{ width: '62%' }} />
          <SkeletonLine style={{ width: '86%' }} />
          <SkeletonBlock className="h-[90px] rounded-[var(--rmd)]" />
          <SkeletonLine style={{ width: '48%' }} />
          <SkeletonLine style={{ width: '72%' }} />
        </Column>
      </Content>
    </Phone>
  );
}

function DemoWebDashboard() {
  return (
    <WebApp className="wf-web-sample">
      <div className="wf-web-top">
        <div className="wf-web-brand">Wireframe Web</div>
        <div className="wf-web-actions">
          <div className="wf-web-chip"></div>
          <div className="wf-web-chip"></div>
        </div>
      </div>

      <div className="wf-web-shell">
        <div className="wf-web-sidebar">
          <div className="wf-web-sideitem on"></div>
          <div className="wf-web-sideitem"></div>
          <div className="wf-web-sideitem"></div>
          <div className="wf-web-sideitem"></div>
        </div>

        <div className="wf-web-main">
          <div className="wf-web-hero">
            <div className="wf-web-hero-title"></div>
            <div className="wf-web-hero-sub"></div>
          </div>

          <div className="wf-web-cards">
            <div className="wf-web-card"></div>
            <div className="wf-web-card"></div>
            <div className="wf-web-card"></div>
            <div className="wf-web-card"></div>
            <div className="wf-web-card"></div>
            <div className="wf-web-card"></div>
          </div>
        </div>

        <div className="wf-web-aside">
          <div className="wf-web-panel"></div>
          <div className="wf-web-panel"></div>
        </div>
      </div>
    </WebApp>
  );
}

function Icon() {
  return (
    <span
      className="inline-flex items-center justify-center w-[32px] h-[32px] rounded-[10px] border border-[var(--g200)] bg-white text-[12px]"
      style={{ fontFamily: 'var(--mono)' }}
      
    >
      i
    </span>
  );
}

export default function App() {
  return (
    <BoardLayout>
      <Section title="Wireframe Framework Demo" subtitle="Gallery">
        <ScreenGrid>
          <ScreenTile id="D01" name="Widgets">
            <DemoWidgets />
          </ScreenTile>
          <ScreenTile id="D02" name="Layout">
            <DemoLayout />
          </ScreenTile>
          <ScreenTile id="D03" name="Stack/Positioned">
            <DemoStack />
          </ScreenTile>
          <ScreenTile id="D04" name="Skeletons">
            <DemoSkeletons />
          </ScreenTile>
        </ScreenGrid>
      </Section>

      <Section title="Web App Examples" subtitle="Desktop / Tablet / Mobile">
        <ScreenGrid>
          <ScreenTile id="W01" name="Dashboard" type="web">
            <DemoWebDashboard />
          </ScreenTile>
        </ScreenGrid>
      </Section>
    </BoardLayout>
  );
}
