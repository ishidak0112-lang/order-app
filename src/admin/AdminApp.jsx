/**
 * @file AdminApp.jsx
 * @description 店舗管理者用アプリのルーティングを管理するコンポーネント
 * 今は仮のページを表示するだけ。後でDashboardなどを追加予定。
 * @author USER
 * @created 2025-09-27
 */

// TODO: 管理画面のルーティングとレイアウトを実装する


import Header from "../components/Header";

export default function AdminApp() {
  return (
    <div>
      <Header title="管理画面（AdminApp）" />
      <main style={{ padding: "16px" }}>
        <p>ここに管理画面のUIを追加予定です。</p>
      </main>
    </div>
  );
}
