<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { CITIES } from '../data/spots'
import SketchIllustration from '../components/SketchIllustration.vue'

const startIndex = ref(0)

const visibleCities = computed(() => {
  const total = CITIES.length
  const count = Math.min(3, total)
  return Array.from({ length: count }, (_, offset) => {
    return CITIES[(startIndex.value + offset) % total]
  })
})

function prevCities() {
  const total = CITIES.length
  startIndex.value = (startIndex.value - 1 + total) % total
}

function nextCities() {
  const total = CITIES.length
  startIndex.value = (startIndex.value + 1) % total
}
</script>

<template>
  <section class="cities-page">
    <header class="section-head">
      <h2>日本城市探索</h2>
      <p class="lead">選擇一座城市，翻開當地的散步地圖與昭和街角風景。</p>
    </header>

    <div class="carousel-stage">
      <button
        type="button"
        class="nav-arrow prev-arrow"
        aria-label="上一座城市"
        @click="prevCities"
      >
        ←
      </button>

      <ul class="city-grid">
        <li v-for="city in visibleCities" :key="city.slug" class="city-item">
          <RouterLink :to="`/cities/${city.slug}`" class="city-card">
            <span class="washi-tape" aria-hidden="true"></span>

            <div class="card-cover">
              <SketchIllustration
                :kind="city.slug"
                :src="city.watercolorUrl"
                :alt="`${city.name}吉卜力水彩插畫`"
                class="cover-art"
              />
              <span class="region-stamp">{{ city.region }}</span>
            </div>

            <div class="card-body">
              <span class="city-en">{{ city.slug.toUpperCase() }}</span>
              <h3 class="city-name">{{ city.name }}</h3>
              <p class="city-tagline">✎ {{ city.tagline }}</p>
              <p class="city-desc">{{ city.summary }}</p>
              <div class="card-footer">
                <span>探索城市 →</span>
              </div>
            </div>
          </RouterLink>
        </li>
      </ul>

      <button
        type="button"
        class="nav-arrow next-arrow"
        aria-label="下一座城市"
        @click="nextCities"
      >
        →
      </button>
    </div>
  </section>
</template>

<style scoped>
.cities-page {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 36px;
}

.section-head {
  margin-bottom: 26px;
}

h2 {
  margin: 0 0 6px;
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: var(--ink);
}

.lead {
  margin: 0;
  color: var(--ink-sub);
  font-size: 0.92rem;
}

.carousel-stage {
  position: relative;
  width: 100%;
}

.nav-arrow {
  position: absolute;
  top: 220px;
  transform: translateY(-50%);
  z-index: 10;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1.2px solid #5c4d3c;
  background-color: #fbf8f1;
  color: #4a3c2e;
  font-size: 1.15rem;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 2px 2px 0 rgba(92, 77, 60, 0.15);
  transition: all 0.15s ease;
}

.prev-arrow {
  left: -28px;
}

.next-arrow {
  right: -28px;
}

.nav-arrow:hover {
  background-color: var(--stamp);
  border-color: var(--stamp);
  color: #fffdf8;
  transform: translateY(-50%) scale(1.05);
}

.city-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.city-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #fbf8f1;
  border: 1.5px solid #5c4d3c;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  padding: 10px;
  transition: transform 0.2s ease;
}

.city-card::after {
  content: '';
  position: absolute;
  inset: 4px;
  border: 1px dashed rgba(92, 77, 60, 0.35);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  pointer-events: none;
}

.city-card:hover {
  transform: translateY(-3px) rotate(-0.3deg);
}

.washi-tape {
  position: absolute;
  top: -10px;
  left: 28px;
  width: 54px;
  height: 16px;
  background-color: var(--tape);
  border-left: 1px dashed rgba(92, 77, 60, 0.3);
  border-right: 1px dashed rgba(92, 77, 60, 0.3);
  transform: rotate(-3deg);
  z-index: 5;
}

.card-cover {
  position: relative;
  width: 100%;
  height: 210px;
  border: 1.2px solid #5c4d3c;
  border-radius: 8px;
  overflow: hidden;
}

.cover-art {
  width: 100%;
  height: 100%;
}

.region-stamp {
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 2px 8px;
  background-color: #c95645;
  color: #fffdf8;
  font-size: 0.72rem;
  border-radius: 4px;
  border: 1px solid #9c3f32;
  transform: rotate(-1.5deg);
  letter-spacing: 0.05em;
}

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 14px 10px 8px;
}

.city-en {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #8c7358;
  margin-bottom: 2px;
}

.city-name {
  margin: 0 0 4px;
  font-size: 1.35rem;
  font-weight: 500;
  color: var(--ink);
}

.city-tagline {
  margin: 0 0 8px;
  font-size: 0.85rem;
  color: var(--stamp);
}

.city-desc {
  margin: 0 0 16px;
  font-size: 0.86rem;
  line-height: 1.65;
  color: var(--ink-sub);
  flex: 1;
}

.card-footer {
  padding-top: 10px;
  border-top: 1px dashed rgba(92, 77, 60, 0.3);
  font-size: 0.84rem;
  color: #6e5a46;
}

.city-card:hover .card-footer {
  color: var(--stamp);
}

@media (max-width: 960px) {
  .city-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .cities-page {
    padding: 0 20px;
  }

  .nav-arrow {
    width: 36px;
    height: 36px;
    font-size: 1rem;
    top: 100px;
  }

  .prev-arrow {
    left: -14px;
  }

  .next-arrow {
    right: -14px;
  }

  .city-grid {
    grid-template-columns: 1fr;
  }
}
</style>