<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  kind: {
    type: String,
    default: 'tokyo'
  },
  src: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    default: ''
  }
})

const imgFailed = ref(false)

watch(
  () => props.src,
  () => {
    imgFailed.value = false
  }
)

function onImgError() {
  console.warn('圖片載入失敗，src 為：', props.src)
  imgFailed.value = true
}
</script>

<template>
  <div class="hand-paper-frame" aria-hidden="true">
    <img
      v-if="src && !imgFailed"
      :src="src"
      :alt="alt"
      class="ghibli-art"
      loading="lazy"
      @error="onImgError"
    />

    <!-- 手繪備援插畫 -->
    <svg v-else viewBox="0 0 360 220" fill="none">
      <defs>
        <linearGradient id="warm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FBF3E6"/>
          <stop offset="100%" stop-color="#EEDFC9"/>
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill="url(#warm-sky)"/>
      <g stroke="#4A3B2C" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 185 Q180 181 342 185" />
        <path d="M22 185 Q180 182 338 185" stroke-width="1.2" opacity="0.6"/>

        <!-- 手繪小房子與屋簷 -->
        <rect x="52" y="86" width="112" height="98" fill="#F4E8D3"/>
        <polygon points="42,86 108,52 174,86" fill="#D47363"/>
        <rect x="72" y="112" width="34" height="42" fill="#E8D2B4"/>
        <rect x="122" y="112" width="34" height="42" fill="#E8D2B4"/>

        <!-- 樹木盆栽 -->
        <circle cx="218" cy="120" r="28" fill="#7FA875" opacity="0.85"/>
        <circle cx="258" cy="115" r="24" fill="#6A9461" opacity="0.85"/>
        <rect x="228" y="144" width="22" height="41" fill="#8C6E51"/>

        <!-- 手寫風格小標籤 -->
        <rect x="134" y="24" width="92" height="20" rx="3" fill="#FBF3E6"/>
        <text x="180" y="38" text-anchor="middle" fill="#5C4532" font-size="9" font-weight="700" font-family="monospace">
          {{ kind.toUpperCase() }}
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.hand-paper-frame {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  background-color: #f7efe2;
}

.ghibli-art {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hand-paper-frame svg {
  width: 100%;
  height: 100%;
  display: block;
}
</style>