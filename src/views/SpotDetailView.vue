<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { CITIES, SPOTS, SPOT_TYPES } from '../data/spots'
import SketchIllustration from '../components/SketchIllustration.vue'

const route = useRoute()

const citySlug = computed(() => String(route.params.city || ''))
const spotId = computed(() => String(route.params.id || ''))

const currentCity = computed(() =>
  CITIES.find((c) => c.slug === citySlug.value)
)

const spot = computed(() =>
  SPOTS.find(
    (item) => item.id === spotId.value && item.city === citySlug.value
  )
)

const typeLabel = computed(() => {
  if (!spot.value) return ''
  return (
    SPOT_TYPES.find((item) => item.key === spot.value.type)?.label ||
    spot.value.type
  )
})

function resolveAssetUrl(url) {
  if (!url) return ''
  if (/^https?:\/\//.test(url)) return url
  const cleanPath = String(url).replace(/^\.?\//, '')
  return `${import.meta.env.BASE_URL}${cleanPath}`
}
</script>

<template>
  <section class="spot-detail-page">
    <div class="back-row">
      <RouterLink :to="`/cities/${citySlug}`" class="back-link">
        ← 返回 {{ currentCity?.name || '城市' }} 景點列表
      </RouterLink>
    </div>

    <div v-if="!spot" class="not-found">
      <h2>找不到這個景點</h2>
      <p>目前網址中的景點編號「{{ spotId }}」不存在或已移除。</p>
      <RouterLink to="/cities" class="text-link">回到城市列表</RouterLink>
    </div>

    <article v-else class="detail-sheet">
      <span class="washi-tape" aria-hidden="true"></span>

      <div class="detail-grid">
        <div class="detail-cover">
          <SketchIllustration
            :kind="spot.type"
            :src="resolveAssetUrl(spot.watercolorUrl)"
            :alt="`${spot.name}吉卜力水彩插畫`"
            class="detail-art"
          />
          <span class="detail-stamp">{{ typeLabel }}</span>
        </div>

        <div class="detail-body">
          <div class="meta-line">
            <span v-if="currentCity" class="city-badge">{{ currentCity.name }}</span>
            <span v-if="spot.area" class="area-text">{{ spot.area }}</span>
          </div>

          <h2 class="spot-title">{{ spot.name }}</h2>

          <p class="spot-description">{{ spot.description }}</p>

          <div v-if="spot.note" class="memo-box">
            <span class="memo-label">✎ 散步小叮嚀</span>
            <p class="memo-text">{{ spot.note }}</p>
          </div>

          <div class="detail-actions">
            <RouterLink :to="`/cities/${spot.city}`" class="action-link">
              看更多 {{ currentCity?.name }} 景點 →
            </RouterLink>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.spot-detail-page {
  width: 100%;
  max-width: 1200px;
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

.detail-sheet {
  position: relative;
  background-color: #fbf8f1;
  border: 1.5px solid #5c4d3c;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  padding: 20px;
}

.detail-sheet::after {
  content: '';
  position: absolute;
  inset: 5px;
  border: 1px dashed rgba(92, 77, 60, 0.35);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  pointer-events: none;
}

.washi-tape {
  position: absolute;
  top: -11px;
  left: 36px;
  width: 64px;
  height: 18px;
  background-color: var(--tape);
  border-left: 1px dashed rgba(92, 77, 60, 0.3);
  border-right: 1px dashed rgba(92, 77, 60, 0.3);
  transform: rotate(-2.5deg);
  z-index: 5;
}

.detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.detail-cover {
  position: relative;
  width: 100%;
  height: 340px;
  border: 1.2px solid #5c4d3c;
  border-radius: 8px;
  overflow: hidden;
}

.detail-art {
  width: 100%;
  height: 100%;
}

.detail-stamp {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 3px 10px;
  border-radius: 4px;
  background-color: #f2e5df;
  color: var(--stamp);
  font-size: 0.78rem;
  border: 1px solid #d4a396;
}

.detail-body {
  padding: 6px 8px;
}

.meta-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 0.82rem;
  color: var(--ink-sub);
}

.city-badge {
  padding: 2px 8px;
  border-radius: 4px;
  background-color: #c95645;
  color: #fffdf8;
  font-size: 0.75rem;
}

.spot-title {
  margin: 0 0 14px;
  font-size: 1.65rem;
  font-weight: 500;
  color: var(--ink);
}

.spot-description {
  margin: 0 0 20px;
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--ink-sub);
}

.memo-box {
  padding: 14px 16px;
  background-color: #f6efe0;
  border: 1px dashed rgba(92, 77, 60, 0.5);
  border-radius: 8px;
  margin-bottom: 22px;
}

.memo-label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--stamp);
  margin-bottom: 6px;
}

.memo-text {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--ink);
}

.detail-actions {
  padding-top: 12px;
  border-top: 1px dashed rgba(92, 77, 60, 0.3);
}

.action-link {
  font-size: 0.88rem;
  color: #6e5a46;
}

.action-link:hover {
  color: var(--stamp);
}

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

@media (max-width: 820px) {
  .spot-detail-page {
    padding: 0 20px;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }

  .detail-cover {
    height: 240px;
  }
}
</style>