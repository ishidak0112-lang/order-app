/**
 * @file App.jsx
 * @description アプリケーション全体のルーティングを管理する
 * お客さん用画面（/customer）と店舗管理画面（/admin）を切り替える
 * @author USER
 * @created 2025-09-27
 * @updated 2025-09-27
 */

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CustomerApp from "./customer/CustomerApp";
import AdminApp from "./admin/AdminApp";

export default function App() {
  return (
    <Router>
      {/* 共通ナビゲーション（デモ用） */}
      {/* <nav style={{ padding: "10px", background: "#f0f0f0" }}>
        <Link to="/customer" style={{ marginRight: "20px" }}>
          お客さん用
        </Link>
        <Link to="/admin">管理画面</Link>
      </nav> */}

      {/* ルーティング */}
      <Routes>
        <Route path="/customer/*" element={<CustomerApp />} />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    </Router>
  );
}
