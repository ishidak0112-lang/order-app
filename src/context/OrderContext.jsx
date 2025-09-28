/**
 * @file OrderContext.jsx
 * @description 注文リストをアプリ全体で共有する Context。
 *              商品の追加・削除・数量変更・確定処理を提供する。 
 * @author USER
 * @created 2025-09-29
 * @updated 2025-09-29
 */

import React, { createContext, useState } from "react";

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  // 商品を追加
  // addToOrder を修正
  const addToOrder = (product, qty = 1) => {
    setOrders((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].quantity += qty;
        return copy;
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  // 数量変更
  const increaseQty = (productId) => {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (productId) => {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // 削除
  const removeFromOrder = (productId) => {
    setOrders((prev) => prev.filter((item) => item.id !== productId));
  };

  // 注文確定
  const submitOrder = () => {
    alert("注文を確定しました！（ここでAPIにPOST）");
    setOrders([]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addToOrder,
        increaseQty,
        decreaseQty,
        removeFromOrder,
        submitOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
