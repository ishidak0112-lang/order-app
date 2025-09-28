/**
 * @file apiClient.js
 * @description Axios の共通設定。Spring Boot のバックエンド API との通信を担当する
 * @author USER
 * @created 2025-09-27
 * @updated 2025-09-28
 */

import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://192.168.3.74:8080", // バックエンドのエンドポイント
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
