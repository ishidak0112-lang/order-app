/**
 * @file ProductTile.jsx
 * @description 商品をタイル状に表示し、注文リストに追加できるコンポーネント（画像付き）
 * @author USER
 * @created 2025-09-27
 * @updated 2025-09-28
 */

import React, { useContext } from "react";
import styles from "./ProductTile.module.css";
import { OrderContext } from "../../context/OrderContext";

export default function ProductTile({ product, onClick }) {
  const { addToOrder } = useContext(OrderContext);

  return (
<div className={styles.card} onClick={onClick}>
  <div className={styles.left}>
    <div className={styles.name}>{product.name}</div>
    <div className={styles.detail}>{product.description || ""}</div>
    <div className={styles.price}>¥{product.price}</div> {/* ✅ 商品名の下に配置 */}
  </div>
  <div className={styles.right}>
    <img src={product.imageUrl} alt={product.name} className={styles.image} />
  </div>
</div>

  );
}
