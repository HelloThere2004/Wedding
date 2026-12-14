<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { WEDDING_SIDES } from '../data/weddingConfig';
import HeroPhoto from '../components/HeroPhoto.vue';
import WeddingCard from '../components/WeddingCard.vue';
import CountdownTimer from '../components/CountdownTimer.vue';
import MapSection from '../components/MapSection.vue';
import RsvpSection from '../components/RsvpSection.vue';

const props = defineProps({
  side: { type: String, required: true },
});

const route = useRoute();
const router = useRouter();

const config = computed(() => WEDDING_SIDES[props.side] || WEDDING_SIDES['nha-gai']);
const guestName = computed(() => String(route.query.guest || '').trim());
const isLocked = computed(() => route.query.lock === '1');

const switchSide = (targetSide) => {
  router.push({ path: `/${targetSide}`, query: route.query });
};
</script>

<template>
  <main class="min-h-screen pb-16">
    <!-- Thanh chuyển đổi nhanh (ẩn đi nếu link có ?lock=1) -->
    <!-- Thanh điều hướng nhanh (ẩn đi nếu link có ?lock=1) -->
    <header v-if="!isLocked" class="sticky top-0 z-30 border-b border-[#EAE0DA] bg-[#FAF7F2]/95 backdrop-blur">
      <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2 px-4 py-3">
        <router-link
          :to="{ path: '/', query: route.query }"
          class="rounded-full border border-[#D8CBC4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#555] transition hover:border-[#7C2D2D] hover:text-[#7C2D2D] sm:text-sm"
        >
          ← Trang chủ
        </router-link>

        <button
          v-for="item in Object.values(WEDDING_SIDES)"
          :key="item.key"
          type="button"
          :class="[
            'rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition sm:text-sm',
            side === item.key
              ? 'bg-[#7C2D2D] text-white shadow-xs'
              : 'border border-[#D8CBC4] bg-white text-[#555] hover:border-[#7C2D2D]',
          ]"
          @click="switchSide(item.key)"
        >
          {{ item.tabLabel }}
        </button>
      </div>
    </header>

    <!-- Ảnh cưới đầu trang -->
    <HeroPhoto :config="config" />

    <!-- Cặp thiệp chính -->
    <WeddingCard :config="config" :guest-name="guestName" />

    <!-- Đếm ngược -->
    <CountdownTimer :target-iso="config.banquet.isoDate" />

    <!-- Bản đồ Google Maps & Sơ đồ -->
    <MapSection :banquet="config.banquet" />

    <!-- RSVP & Lời chúc -->
    <RsvpSection :side-key="config.key" :initial-guest-name="guestName" />

    <footer class="mt-8 text-center font-serif-formal text-sm text-[#8E7C74]">
      <p class="font-script text-2xl text-[#7C2D2D]">Minh Phương &amp; Bình Ca</p>
      <p class="mt-1">01 – 02 . 01 . 2027</p>
    </footer>
  </main>
</template>