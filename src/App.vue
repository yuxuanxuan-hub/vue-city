<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink to="/cities" class="brand">
          <!-- 手繪小地圖針 SVG -->
          <svg class="sketch-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M14 25C14 25 6 17.2 6 11.2C6 6.8 9.6 3.5 14 3.5C18.4 3.5 22 6.8 22 11.2C22 17.2 14 25 14 25Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="14" cy="11" r="2.8" stroke="currentColor" stroke-width="1.5"/>
          </svg>
          <span>日本城市旅誌</span>
        </RouterLink>

        <nav class="nav">
          <RouterLink to="/cities" class="nav-link">全部城市</RouterLink>
          <RouterLink to="/cities/tokyo" class="nav-link">東京</RouterLink>
          <RouterLink to="/cities/kyoto" class="nav-link">京都</RouterLink>
          <RouterLink to="/cities/osaka" class="nav-link">大阪</RouterLink>
          <RouterLink to="/cities/fukuoka" class="nav-link">福岡</RouterLink>
        </nav>
      </div>
    </header>

    <main class="site-main">
      <RouterView />
    </main>


  </div>
</template>

<style>
:root {
  --bg-paper: #f7f4ed;
  --bg-card: #fcfaf5;
  --bg-hover: #efeae0;
  --line: #cfc8ba;
  --line-dark: #7d7569;
  --ink: #2f2b27;
  --ink-sub: #6e675e;
  --stamp: #9b3f37;
  --tape: rgba(214, 198, 169, 0.45);
  /* 手繪不規則線框圓角 */
  --sketch-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  --sketch-radius-sm: 120px 12px 110px 12px / 12px 110px 12px 120px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: var(--bg-paper);
  /* 細微紙張點點紋理 */
  background-image: radial-gradient(rgba(125, 117, 105, 0.12) 0.75px, transparent 0.75px);
  background-size: 18px 18px;
  color: var(--ink);
  font-family: 'Noto Sans TC', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.75;
  letter-spacing: 0.04em;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-header {
  border-bottom: 1.5px dashed var(--line);
  background-color: rgba(247, 244, 237, 0.92);
}

.header-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1.08rem;
  font-weight: 500;
  letter-spacing: 0.08em;
}

.sketch-icon {
  width: 22px;
  height: 22px;
  color: var(--stamp);
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.nav-link {
  font-size: 0.92rem;
  color: var(--ink-sub);
  padding: 2px 4px 4px;
  position: relative;
  transition: color 0.15s ease;
}

.nav-link:hover {
  color: var(--ink);
}

/* 手繪鉛筆底線效果 */
.nav-link.router-link-active {
  color: var(--ink);
  font-weight: 500;
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  left: -2px;
  right: -2px;
  bottom: 0;
  height: 6px;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M2 8 Q 28 3, 52 7 T 98 5' stroke='%239b3f37' stroke-width='2.4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
}

.site-main {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 68px;
}

.site-footer {
  border-top: 1.5px dashed var(--line);
}

.footer-inner {
  max-width: 780px;
  margin: 0 auto;
  padding: 18px 24px;
  font-size: 0.82rem;
  color: var(--ink-sub);
}
</style>