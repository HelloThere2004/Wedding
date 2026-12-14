<script setup>
import { ref } from 'vue';

defineProps({
  banquet: { type: Object, required: true },
});

const mapMode = ref('google');
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-10">
    <div class="rounded-2xl border border-[#DFCFC6] bg-white p-6 text-center shadow-xs sm:p-8">
      <p class="font-serif-formal text-base font-bold tracking-[0.16em] text-[#6E5D55] uppercase">
        BẢN ĐỒ CHỈ ĐƯỜNG
      </p>
      <h3 class="font-serif-formal mt-1 text-2xl font-bold text-[#7C2D2D] sm:text-3xl">
        {{ banquet.venueName }}
      </h3>
      <p class="mt-1.5 text-base font-medium text-[#222]">{{ banquet.address }}</p>

      <div class="mt-5 inline-flex rounded-full border border-[#DFCFC6] bg-[#FAF7F2] p-1">
        <button
          type="button"
          :class="[
            'rounded-full px-4 py-2 text-sm font-semibold transition',
            mapMode === 'google'
              ? 'bg-[#7C2D2D] text-white shadow-xs'
              : 'text-[#333] hover:text-[#7C2D2D]',
          ]"
          @click="mapMode = 'google'"
        >
          Google Maps trực tiếp
        </button>
        <button
          type="button"
          :class="[
            'rounded-full px-4 py-2 text-sm font-semibold transition',
            mapMode === 'image'
              ? 'bg-[#7C2D2D] text-white shadow-xs'
              : 'text-[#333] hover:text-[#7C2D2D]',
          ]"
          @click="mapMode = 'image'"
        >
          Sơ đồ đường đi
        </button>
      </div>

      <div class="mt-5 overflow-hidden rounded-xl border border-[#ECE4DF] bg-[#FDFBF7]">
        <iframe
          v-if="mapMode === 'google'"
          :src="banquet.googleMapsEmbedUrl"
          class="h-[360px] w-full border-0 sm:h-[440px]"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        />
        <img
          v-else
          :src="banquet.mapImage"
          :alt="`Sơ đồ đường đi đến ${banquet.venueName}`"
          class="mx-auto max-h-[440px] w-full object-contain"
          loading="lazy"
        />
      </div>

      <div class="mt-6">
        <a
          :href="banquet.googleMapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full bg-[#7C2D2D] px-7 py-3.5 text-base font-semibold text-white transition hover:bg-[#632222]"
        >
          Mở chỉ đường trên Google Maps
        </a>
      </div>
    </div>
  </section>
</template>