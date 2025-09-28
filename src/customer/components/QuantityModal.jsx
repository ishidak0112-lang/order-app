/**
 * @file QuantityModal.jsx
 * @description 商品を注文リストに追加する前に数量を入力させるモーダル。
 *              商品名・画像・単価を表示し、数量を入力して「追加」できる。 
 */

import React, { useState, useContext } from "react";
import styles from "./QuantityModal.module.css";
import { OrderContext } from "../../context/OrderContext";

export default function QuantityModal({ product, onClose }) {
  const { addToOrder } = useContext(OrderContext);
  const [qty, setQty] = useState(1);

  const handleSubmit = () => {
    addToOrder(product, qty);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3>{product.name}</h3>
        <p>単価: ¥{product.price}</p>

        <div className={styles.controls}>
          <button onClick={() => setQty((q) => Math.max(1, q - 1))}>－</button>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
          />
          <button onClick={() => setQty((q) => q + 1)}>＋</button>
        </div>

        <div className={styles.actions}>
          <button onClick={onClose} className={styles.cancelBtn}>
            キャンセル
          </button>
          <button onClick={handleSubmit} className={styles.addBtn}>
            追加
          </button>
        </div>
      </div>
    </div>
  );
}
