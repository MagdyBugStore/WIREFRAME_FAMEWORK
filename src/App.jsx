import React from "react";
import "../src/styles/index.css";

import BoardLayout from "./components/board/BoardLayout";
import BoardGroup from "./components/board/BoardGroup";
import BoardItem from "./components/board/BoardItem";

// ── Desktop screens (Only active ones) ──
import W01_HomePage from "./screens/user/W01_HomePage";
import W02_SearchResults from "./screens/user/W02_SearchResults";
import W03_TourDetail from "./screens/user/W03_TourDetail";

// ── Mobile screens (Only active ones) ──
import {
  M01_HomePage,
  M02_SearchResults,
  M03_TourDetail,
} from "./screens/mobile/M_HardScreens";

export default function App() {
  // تحديث الأرقام لتعكس الوضع الحالي
  const userScreens = 3; 
  const totalScreens = userScreens;
  const totalViews = totalScreens * 2; // Desktop + Mobile

  return (
    <BoardLayout>
      <BoardGroup 
        title="صعب" 
        count={userScreens} 
        subtitle={`${userScreens} Screens · Desktop + Mobile`}
      >
        <BoardItem
          id="W01"
          name="الصفحة الرئيسية"
          url="el-eman.com/"
          mobile={<M01_HomePage />}
        >
          <W01_HomePage />
        </BoardItem>

        <BoardItem
          id="W02"
          name="البحث ونتائج البحث"
          url="el-eman.com/search"
          mobile={<M02_SearchResults />}
        >
          <W02_SearchResults />
        </BoardItem>

        <BoardItem
          id="W03"
          name="تفاصيل الرحلة"
          url="el-eman.com/tours/sharm"
          mobile={<M03_TourDetail />}
        >
          <W03_TourDetail />
        </BoardItem>
      </BoardGroup>
    </BoardLayout>
  );
}