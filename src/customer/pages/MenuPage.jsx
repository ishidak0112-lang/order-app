/**
 * @file MenuPage.jsx
 * @description バックエンドから商品とカテゴリを取得し、カテゴリで絞り込みつつ ProductTile を表示するページ。
 *              注文は右下の注文リストボタン（FAB）からモーダルを開いて確定する方式にする。 
 * @author USER
 * @created 2025-09-27
 * @updated 2025-09-29
 */

import React, { useEffect, useState, useContext } from "react";
import { fetchProducts } from "../../services/productService";
import { fetchCategories } from "../../services/categoryService";
import ProductTile from "../components/ProductTile";
import OrderList from "../components/OrderList";
import QuantityModal from "../components/QuantityModal";
import styles from "./MenuPage.module.css";
import { OrderContext } from "../../context/OrderContext";

export default function MenuPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isOrderOpen, setOrderOpen] = useState(false);

  // ✅ 商品クリックでモーダルを開く用
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { orders } = useContext(OrderContext);

  useEffect(() => {
    fetchProducts().then(setProducts).catch(console.error);
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category?.id === selectedCategory)
    : products;

  return (
    <div className={styles.container}>
      <h2>メニュー</h2>

      {/* カテゴリ */}
      <div className={styles.categoryHeader}>
        <button
          onClick={() => setSelectedCategory(null)}
          className={`${styles.categoryButton} ${
            !selectedCategory ? styles.active : ""
          }`}
        >
          すべて
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`${styles.categoryButton} ${
              selectedCategory === cat.id ? styles.active : ""
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* 商品一覧 */}
      <main className={styles.grid}>
        {filteredProducts.map((product) => (
          <ProductTile
            key={product.id}
            product={product}
            onClick={() => setSelectedProduct(product)}
          />
        ))}
      </main>

      {/* 数量入力モーダル */}
      {selectedProduct && (
        <QuantityModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* FAB */}
      <button className={styles.fab} onClick={() => setOrderOpen(true)}>
        注文リスト
        {orders.length > 0 && (
          <span className={styles.badge}>{orders.length}</span>
        )}
      </button>

      {/* モーダル */}
      {isOrderOpen && <OrderList onClose={() => setOrderOpen(false)} />}
    </div>
  );
}