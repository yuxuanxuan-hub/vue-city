<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { CITIES, SPOTS, SPOT_TYPES } from '../data/spots'
import SketchIllustration from '../components/SketchIllustration.vue'

const route = useRoute()
const router = useRouter()

const citySlug = computed(() => String(route.params.city || ''))

const currentCity = computed(() =>
  CITIES.find((c) => c.slug === citySlug.value)
)

const currentType = computed(() => {
  const t = route.query.type
  const validTypes = SPOT_TYPES.map((item) => item.key)
  return validTypes.includes(t) ? t : 'all'
})

const filteredSpots = computed(() => {
  return SPOTS.filter((spot) => {
    const matchCity = spot.city === citySlug.value
    const matchType =
      currentType.value === 'all' || spot.type === currentType.value
    return matchCity && matchType
  })
})

const startIndex = ref(0)

watch([citySlug, currentType], () => {
  startIndex.value = 0
})

const visibleSpots = computed(() => {
  const list = filteredSpots.value
  const total = list.length
  if (total <= 3) return list
  return Array.from({ length: 3 }, (_, offset) => {
    return list[(startIndex.value + offset) % total]
  })
})

function prevSpots() {
  const total = filteredSpots.value.length
  if (total <= 3) return
  startIndex.value = (startIndex.value - 1 + total) % total
}

function nextSpots() {
  const total = filteredSpots.value.length
  if (total <= 3) return
  startIndex.value = (startIndex.value + 1) % total
}

function selectType(typeKey) {
  const nextQuery =
    typeKey === 'all' ? {} : { ...route.query, type: typeKey }

  router.push({
    name: 'city-spots',
    params: { city: citySlug.value },
    query: nextQuery
  })
}

function getTypeLabel(typeKey) {
  return SPOT_TYPES.find((item) => item.key === typeKey)?.label || typeKey
}

function resolveSpotImage(url) {
  if (!url) return ''
  if (/^https?:\/\//.test(url)) return url
  const cleanPath = String(url).replace(/^\.?\//, '')
  return `${import.meta.env.BASE_URL}${cleanPath}`
}
</script>

<template>
  <section class="city-spots-page">
    <div class="back-row">
      <RouterLink to="/cities" class="back-link">← 返回城市列表</RouterLink>
    </div>

    <div v-if="!currentCity" class="not-found">
      <h2>找不到這個城市</h2>
      <p>目前網址中的城市參數「{{ citySlug }}」不在支援清單內。</p>
      <RouterLink to="/cities" class="text-link">回到城市列表</RouterLink>
    </div>

    <template v-else>
      <header class="page-header">
        <span class="city-en">{{ currentCity.slug.toUpperCase() }}</span>
        <h2>{{ currentCity.name }}</h2>
        <p class="lead">{{ currentCity.summary }}</p>
      </header>

      <div class="filter-bar" role="group" aria-label="景點類型篩選">
        <button
          v-for="item in SPOT_TYPES"
          :key="item.key"
          type="button"
          class="filter-btn"
          :class="{ active: currentType === item.key }"
          @click="selectType(item.key)"
        >
          {{ item.label }}
        </button>
      </div>

      <p v-if="filteredSpots.length === 0" class="empty-text">
        這個城市目前沒有「{{ getTypeLabel(currentType) }}」類型的景點。
      </p>

      <div v-else class="carousel-stage">
        <button
          v-if="filteredSpots.length > 3"
          type="button"
          class="nav-arrow prev-arrow"
          aria-label="上一組景點"
          @click="prevSpots"
        >
          ←
        </button>

        <ul class="spot-grid">
          <li v-for="spot in visibleSpots" :key="spot.id" class="spot-item">
            <RouterLink
              :to="`/cities/${spot.city}/spots/${spot.id}`"
              class="spot-card"
            >
              <span class="washi-tape" aria-hidden="true"></span>

              <div class="spot-thumb-wrap">
                <SketchIllustration
                  :kind="spot.type"
                  :src="resolveSpotImage(spot.watercolorUrl)"
                  :alt="`${spot.name}吉卜力水彩插畫`"
                  class="spot-thumb"
                />
              </div>

              <div class="spot-content">
                <div class="spot-top">
                  <span class="spot-name">{{ spot.name }}</span>
                  <span class="spot-stamp">{{ getTypeLabel(spot.type) }}</span>
                </div>
                <p v-if="spot.area" class="spot-area">{{ spot.area }}</p>
                <p class="spot-desc">{{ spot.description }}</p>
                <div class="card-footer">
                  <span>查看筆記 →</span>
                </div>
              </div>
            </RouterLink>
          </li>
        </ul>

        <button
          v-if="filteredSpots.length > 3"
          type="button"
          class="nav-arrow next-arrow"
          aria-label="下一組景點"
          @click="nextSpots"
        >
          →
        </button>
      </div>
    </template>
  </section>
</template>

<style scoped>
.city-spots-page {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 36px;
}

.back-row {
  margin-bottom: 20px;
}

.back-link {
  font-size: 0.88rem;
  color: var(--ink-sub);
}

.back-link:hover {
  color: var(--ink);
}

.page-header {
  margin-bottom: 20px;
}

.city-en {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--stamp);
  margin-bottom: 2px;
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

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
}

.filter-btn {
  padding: 5px 15px;
  border: 1.2px solid #5c4d3c;
  border-radius: 6px;
  background-color: #fbf8f1;
  color: var(--ink-sub);
  font-size: 0.85rem;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-btn:hover {
  color: var(--ink);
  background-color: #f4edd9;
}

.filter-btn.active {
  background-color: var(--stamp);
  border-color: var(--stamp);
  color: #fffdf8;
}

.carousel-stage {
  position: relative;
  width: 100%;
}

.nav-arrow {
  position: absolute;
  top: 210px;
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

.spot-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.spot-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #fbf8f1;
  border: 1.5px solid #5c4d3c;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  padding: 10px;
  transition: transform 0.18s ease;
}

.spot-card::after {
  content: '';
  position: absolute;
  inset: 4px;
  border: 1px dashed rgba(92, 77, 60, 0.35);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  pointer-events: none;
}

.spot-card:hover {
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

.spot-thumb-wrap {
  width: 100%;
  height: 190px;
  border: 1.2px solid #5c4d3c;
  border-radius: 8px;
  overflow: hidden;
}

.spot-thumb {
  width: 100%;
  height: 100%;
}

.spot-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 12px 8px 6px;
}

.spot-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.spot-name {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--ink);
}

.spot-stamp {
  padding: 2px 8px;
  border-radius: 4px;
  background-color: #f2e5df;
  color: var(--stamp);
  font-size: 0.72rem;
  border: 1px solid #d4a396;
  white-space: nowrap;
}

.spot-area {
  margin: 0 0 6px;
  font-size: 0.78rem;
  color: var(--ink-sub);
}

.spot-desc {
  margin: 0 0 14px;
  font-size: 0.84rem;
  line-height: 1.62;
  color: var(--ink-sub);
  flex: 1;
}

.card-footer {
  padding-top: 10px;
  border-top: 1px dashed rgba(92, 77, 60, 0.3);
  font-size: 0.84rem;
  color: #6e5a46;
}

.spot-card:hover .card-footer {
  color: var(--stamp);
}

.empty-text,
.not-found {
  padding: 24px;
  background-color: #fbf8f1;
  border: 1.5px dashed #5c4d3c;
  border-radius: 10px;
  color: var(--ink-sub);
}

.text-link {
  display: inline-block;
  margin-top: 8px;
  border-bottom: 1px solid var(--line-dark);
}

@media (max-width: 960px) {
  .spot-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .city-spots-page {
    padding: 0 20px;
  }

  .nav-arrow {
    width: 36px;
    height: 36px;
    font-size: 1rem;
    top: 90px;
  }

  .prev-arrow {
    left: -14px;
  }

  .next-arrow {
    right: -14px;
  }

  .spot-grid {
    grid-template-columns: 1fr;
  }
}
</style>