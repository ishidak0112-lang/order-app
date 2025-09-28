/**
 * @file Button.jsx
 * @description 共通ボタンコンポーネント。用途に応じてスタイルを切り替え可能
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import React from "react";
import styles from "./Button.module.css";

/**
 * Button コンポーネント
 * 
 * @param {Object} props - コンポーネントの引数
 * @param {string} props.label - ボタンに表示するテキスト
 * @param {string} [props.variant="primary"] - ボタンの種類 ("primary" | "secondary" | "danger")
 * @param {Function} props.onClick - クリック時の処理
 * @returns {JSX.Element} ボタン要素
 */
export default function Button({ label, variant = "primary", onClick }) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
