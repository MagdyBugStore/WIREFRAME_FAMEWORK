import React from 'react';
import Phone from '../../components/ui/Phone';

export default function ScheduleMgmt() {
  return (
    <Phone>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--g400)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>O09</div>
          <div>Schedule Mgmt</div>
        </div>
      </div>
    </Phone>
  );
}
