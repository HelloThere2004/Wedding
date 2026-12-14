<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { WEDDING_SIDES } from '../data/weddingConfig';

const route = useRoute();
const router = useRouter();

const guestName = computed(() => String(route.query.guest || '').trim());

const sides = [
  {
    ...WEDDING_SIDES['nha-gai'],
    badge: 'TIỆC NHÀ GÁI · LỄ VU QUY',
    dateDisplay: 'Thứ Sáu · 01/01/2027 (11:00)',
    locationShort: 'Nhà hàng Sen Vàng (Golden Lotus) — Biên Hòa, Đồng Nai',
  },
  {
    ...WEDDING_SIDES['nha-trai'],
    badge: 'TIỆC NHÀ TRAI · LỄ TÂN HÔN',
    dateDisplay: 'Thứ Bảy · 02/01/2027 (11:00)',
    locationShort: 'Riverside Palace — Quận 4, TP. Hồ Chí Minh',
  },
];

const goToSide = (sideKey) => {
  router.push({
    path: `/${sideKey}`,
    query: route.query, // Giữ nguyên ?guest=... nếu có
  });
};
</script>

<template>
  <main class="min-h-screen bg-[#FAF7F2] px-4 py-10 text-[#1A1A1A]">
    <div class="mx-auto max-w-4xl text-center">
      <!-- Lời mở đầu -->
      <p class="font-serif-formal text-sm font-bold tracking-[0.24em] text-[#8E7C74] uppercase sm:text-base">
        TRÂN TRỌNG KÍNH MỜI
      </p>

      <p
        v-if="guestName"
        class="font-serif-formal mt-2 text-2xl font-bold italic text-[#7C2D2D] sm:text-3xl"
      >
        {{ guestName }}
      </p>

      <h1 class="font-script mt-3 text-4xl font-bold text-[#7C2D2D] sm:text-6xl">
        Bình Ca <span class="mx-1 text-3xl text-[#8E7C74] sm:text-4xl">&amp;</span> Minh Phương
      </h1>

      <p class="font-serif-formal mt-2 text-base font-semibold tracking-wider text-[#333] sm:text-lg">
        01 – 02 . 01 . 2027 · Bính Ngọ
      </p>

      <!-- Ảnh cưới -->
      <div
        class="mx-auto mt-6 max-w-sm rounded-xl border border-[#8E7C74]/60 bg-white p-2.5 shadow-sm sm:max-w-md sm:p-3"
      >
        <div class="overflow-hidden rounded-lg bg-[#F4ECE6]">
          <img
            src="/images/anh-cuoi.jpg"
            alt="Ảnh cưới Bình Ca & Minh Phương"
            class="block h-auto w-full"
          />
        </div>
      </div>

      <!-- Tiêu đề chọn thiệp -->
      <div class="mt-10">
        <p class="font-serif-formal text-lg font-bold tracking-[0.14em] text-[#1A1A1A] uppercase sm:text-xl">
          CHỌN THIỆP MỜI THAM DỰ
        </p>
        <p class="mt-1 text-sm font-medium text-[#555] sm:text-base">
          Vui lòng chọn buổi tiệc bạn sẽ đến chung vui cùng gia đình chúng tôi
        </p>
      </div>

      <!-- 2 Thẻ chọn Nhà Gái / Nhà Trai -->
      <div class="mt-6 grid grid-cols-1 gap-5 text-left sm:grid-cols-2">
        <button
          v-for="item in sides"
          :key="item.key"
          type="button"
          class="group flex flex-col justify-between rounded-2xl border-2 border-[#DFCFC6] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#7C2D2D] hover:shadow-md"
          @click="goToSide(item.key)"
        >
          <div>
            <span
              class="inline-block rounded-full bg-[#FAF0EC] px-3.5 py-1 text-xs font-bold tracking-wider text-[#7C2D2D]"
            >
              {{ item.badge }}
            </span>

            <h2 class="font-serif-formal mt-3 text-2xl font-bold text-[#1A1A1A] group-hover:text-[#7C2D2D]">
              {{ item.banquet.venueName }}
            </h2>

            <p class="mt-2 text-base font-bold text-[#7C2D2D]">
              {{ item.dateDisplay }}
            </p>

            <p class="mt-1.5 text-sm leading-relaxed font-medium text-[#444]">
              {{ item.locationShort }}
            </p>
          </div>

          <div class="mt-6 flex items-center justify-between border-t border-[#F0E6E0] pt-4">
            <span class="text-sm font-bold text-[#7C2D2D] sm:text-base">
              Mở thiệp &amp; Xác nhận tham dự
            </span>
            <span class="text-lg font-bold text-[#7C2D2D] transition-transform group-hover:translate-x-1">
              →
            </span>
          </div>
        </button>
      </div>
    </div>
  </main>
</template>