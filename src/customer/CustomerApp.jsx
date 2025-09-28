/**
 * @file CustomerApp.jsx
 * @description お客さん用アプリのルーティングを管理するエントリーポイント
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import FooterNav from "./components/FooterNav";

// ページ
import MenuPage from "./pages/MenuPage";
import OrderHistory from "./pages/OrderHistory";
import PaymentHistory from "./pages/PaymentHistory";

/**
 * CustomerApp コンポーネント
 * - お客さん向けのルートを定義
 * - フッターナビを常に表示
 */
export default function CustomerApp() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* メインコンテンツ */}
      <main className="flex-1 p-4 bg-gray-50">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/payments" element={<PaymentHistory />} />
        </Routes>
      </main>

      {/* 共通フッターナビ */}
      <FooterNav />
    </div>
  );
}
