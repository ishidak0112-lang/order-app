/**
 * @file PaymentHistory.jsx
 * @description 支払い済みの会計履歴を表示するページコンポーネント
 *              将来的にはAPI連携し、サーバーから履歴データを取得予定
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import styles from "./PaymentHistory.module.css";

/**
 * PaymentHistory コンポーネント
 * - 支払い履歴をリスト形式で表示する
 * - 現在はダミーデータを使用
 * @returns {JSX.Element}
 */
export default function PaymentHistory() {
  // 仮の支払い履歴データ（将来的にAPIから取得）
  const payments = [
    { id: 1, date: "2025-09-20", method: "現金", total: 1500 },
    { id: 2, date: "2025-09-22", method: "カード", total: 2300 },
  ];

  return (
    <div className={styles.container}>
      {/* 見出し */}
      <h2>会計履歴</h2>

      {/* 支払いリスト */}
      <ul className={styles.list}>
        {payments.map((p) => (
          <li key={p.id}>
            {p.date} - {p.method} - ¥{p.total}
          </li>
        ))}
      </ul>
    </div>
  );
}
