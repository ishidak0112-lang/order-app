/**
 * @file main.jsx
 * @description React アプリケーションのエントリーポイント
 * DOM に App コンポーネントをマウントする
 * @author USER
 * @created 2025-09-27
 * @updated 2025-09-27
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { OrderProvider } from "./context/OrderContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <OrderProvider>
      <App />
    </OrderProvider>
  </React.StrictMode>
);

