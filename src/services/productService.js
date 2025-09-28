/**
 * @file productService.js
 * @description 商品APIとの通信を行うサービスモジュール。商品一覧取得などの処理を定義する
 * @author USER
 * @created 2025-09-27
 * @updated 2025-09-28
 */

import apiClient from "./apiClient";

/**
 * 商品一覧を取得する
 * @returns {Promise<Array>} 商品データの配列
 */
export const fetchProducts = async () => {
  const response = await apiClient.get("/products");
  return response.data;
};
