<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

const props = defineProps({
  targetIso: { type: String, required: true },
  label: { type: String, default: 'Đếm ngược tới ngày chung vui' },
});

const remaining = ref({ days: 0, hours: 0, minutes: 0, seconds: 0 });
let timerId = null;

const updateTimer = () => {
  const diff = Math.max(0, new Date(props.targetIso).getTime() - Date.now());
  remaining.value = {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

watch(() => props.targetIso, updateTimer, { immediate: true });
onMounted(() => {
  timerId = setInterval(updateTimer, 1000);
});
onUnmounted(() => clearInterval(timerId));
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 py-8 text-center">
    <p class="font-serif-formal text-xl font-bold tracking-[0.12em] text-[#7C2D2D] uppercase sm:text-2xl">
      {{ label }}
    </p>
    <div class="mt-5 grid grid-cols-4 gap-3 sm:gap-5">
      <div
        v-for="(val, key) in {
          Ngày: remaining.days,
          Giờ: remaining.hours,
          Phút: remaining.minutes,
          Giây: remaining.seconds,
        }"
        :key="key"
        class="rounded-xl border border-[#DFCFC6] bg-white py-4 shadow-xs"
      >
        <p class="font-serif-formal text-3xl font-bold text-[#7C2D2D] sm:text-5xl">
          {{ String(val).padStart(2, '0') }}
        </p>
        <p class="mt-1 text-sm font-semibold tracking-wider text-[#333] uppercase">{{ key }}</p>
      </div>
    </div>
  </section>
</template>