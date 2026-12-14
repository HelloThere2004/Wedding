<script setup>
defineProps({
  config: { type: Object, required: true },
});
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 pt-8 pb-4 text-center">
    <p class="font-serif-formal text-base font-bold tracking-[0.22em] text-[#7C2D2D] uppercase sm:text-lg">
      TRÂN TRỌNG BÁO TIN HỶ SỰ
    </p>

    <div
      class="mx-auto mt-4 max-w-md rounded-xl border border-[#8E7C74]/60 bg-white p-2.5 shadow-sm sm:max-w-lg sm:p-3.5"
    >
      <div class="overflow-hidden rounded-lg bg-[#F4ECE6]">
        <img
          :src="config.heroImage"
          alt="Ảnh cưới Bình Ca & Minh Phương"
          class="block h-auto w-full"
        />
      </div>
    </div>
  </section>
</template>