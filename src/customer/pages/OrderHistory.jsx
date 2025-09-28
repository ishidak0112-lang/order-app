/**
 * @file OrderHistory.jsx
 * @description 過去の注文履歴を表示するページコンポーネント
 *              - 将来的にはAPIと連携して履歴を取得予定
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import styles from "./OrderHistory.module.css";

/**
 * OrderHistory コンポーネント
 * - 注文履歴をリスト形式で表示
 * - 現在はダミーデータを使用
 * @returns {JSX.Element}
 */
export default function OrderHistory() {
  // 仮の注文履歴データ（将来的にAPIから取得）
  const orders = [
    { id: 1, date: "2025-09-25", items: ["コーヒー", "ケーキ"], total: 700 },
    { id: 2, date: "2025-09-26", items: ["ビール", "ピザ"], total: 1400 },
  ];

  return (
    <div className={styles.container}>
      {/* 見出し */}
      <h2>注文履歴</h2>

      {/* 注文リスト */}
      <ul className={styles.list}>
        {orders.map((order) => (
          <li key={order.id}>
            {order.date} - {order.items.join(", ")} - ¥{order.total}
          </li>
        ))}
      </ul>
    </div>
  );
}
