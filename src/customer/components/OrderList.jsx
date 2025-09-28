/**
 * @file OrderList.jsx
 * @description 注文リストモーダル。選択された商品一覧を表示し、数量の増減・削除・注文確定ができる。
 *              MenuPage の右下ボタン（FAB）から開閉されることを想定する。 
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-29
 */

import React, { useContext } from "react";
import styles from "./OrderList.module.css";
import { OrderContext } from "../../context/OrderContext";

export default function OrderList({ onClose }) {
  const {
    orders,
    increaseQty,
    decreaseQty,
    removeFromOrder,
    submitOrder,
  } = useContext(OrderContext);

  const totalPrice = orders.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>注文リスト</h2>

        {orders.length === 0 ? (
          <p>商品が追加されていません</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th id="th1">商品名</th>
                <th id="th2">数量</th>
                <th id="th3">合計</th>
                <th id="th4">操作</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>
                    <div className={styles.qtyControls}>
                      <button
                        onClick={() => decreaseQty(item.id)}
                        disabled={item.quantity <= 1}
                      >
                        －
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)}>＋</button>
                    </div>
                  </td>
                  <td>¥{item.price * item.quantity}</td>
                  <td>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => removeFromOrder(item.id)}
                    >
                      削除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <p className={styles.total}>総計: ¥{totalPrice}</p>

        <div className={styles.actions}>
          <button onClick={onClose} className={styles.cancelBtn}>
            閉じる
          </button>
          {orders.length > 0 && (
            <button
              onClick={() => {
                submitOrder();
                onClose();
              }}
              className={styles.submitBtn}
            >
              注文する
            </button>
          )}
        </div>
      </div>
    </div>
  );
}