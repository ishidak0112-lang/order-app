/**
 * @file FooterNav.jsx
 * @description お客さん用アプリのフッターナビゲーションバー（商品選択/注文履歴/会計履歴）を表示するコンポーネント
 * @autor USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./FooterNav.module.css";

/**
 * FooterNav コンポーネント
 * - スマホ画面下部に固定されるナビゲーションバー
 * - 現在のページに応じてアクティブスタイルを適用
 */
export default function FooterNav() {
  const location = useLocation();

  return (
    <nav className={styles.footerNav}>
      <Link
        to="/"
        className={`${styles.navItem} ${
          location.pathname === "/" ? styles.active : ""
        }`}
      >
        <span>🍴</span>
        <span>商品</span>
      </Link>
      <Link
        to="/orders"
        className={`${styles.navItem} ${
          location.pathname === "/orders" ? styles.active : ""
        }`}
      >
        <span>📜</span>
        <span>履歴</span>
      </Link>
      <Link
        to="/payments"
        className={`${styles.navItem} ${
          location.pathname === "/payments" ? styles.active : ""
        }`}
      >
        <span>💳</span>
        <span>会計</span>
      </Link>
    </nav>
  );
}
