import React from 'react';
export default function Phone({ children }) {
  return (
    <div className="phone">
      <div className="sb">
        <div className="sb-time">9:41</div>
        <div className="sb-icons">
          <div className="sb-dot sm"></div>
          <div className="sb-dot sm"></div>
          <div className="sb-dot"></div>
        </div>
      </div>
      {children}
    </div>
  );
}
