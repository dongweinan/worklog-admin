"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

// 在 React 水合前注入主题，从 localStorage 读取，避免闪烁。
// 通过 useServerInsertedHTML 在服务端渲染 HTML 时注入一次，
// 客户端不会重新创建 script 元素，避免 React 开发期的 script 警告。
const themeInit = `(function(){
  try {
    var t = localStorage.getItem("theme") || "light";
    if (t === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();`;

export function ThemeInit() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: themeInit }} />;
  });

  return null;
}