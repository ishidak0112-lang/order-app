/**
 * @file categoryService.js
 * @description カテゴリAPIとの通信を行うサービスモジュール。カテゴリ一覧取得を提供する
 * @author USER
 * @created 2025-09-28
 * @updated 2025-09-28
 */

import apiClient from "./apiClient";

/**
 * カテゴリ一覧を取得する
 * @returns {Promise<Array>} カテゴリ配列
 */
export const fetchCategories = async () => {
  const response = await apiClient.get("/categories");
  return response.data;
};
