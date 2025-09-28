/**
 * @file Header.jsx
 * @description ページ上部にタイトルを表示する共通ヘッダーコンポーネント
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import React from "react";
import styles from "./Header.module.css";

/**
 * Header コンポーネント
 * 
 * @param {Object} props - コンポーネントの引数
 * @param {string} props.title - ページタイトル
 * @returns {JSX.Element} ヘッダー要素
 */
export default function Header({ title }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}

