<script setup>
defineProps({
  config: { type: Object, required: true },
  guestName: { type: String, default: '' },
});
</script>

<template>
  <section class="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-2 lg:items-stretch">
    <!-- TỜ 1: THIỆP BÁO TIN (KHUNG CHỮ NHẬT) -->
    <article
      class="relative flex flex-col justify-between border border-[#8E7C74]/60 bg-white px-5 py-10 text-center shadow-sm sm:px-9"
    >
      <!-- Họa tiết hoa tối giản trên đỉnh -->
      <div class="mx-auto mb-5 flex justify-center text-[#7C2D2D]">
        <svg class="h-20 w-16" viewBox="0 0 80 100" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M40 95 C40 65, 38 40, 42 12" stroke-linecap="round" />
          <path d="M40 72 C28 65, 22 52, 26 42" stroke-linecap="round" />
          <path d="M40 60 C52 54, 58 42, 54 32" stroke-linecap="round" />
          <circle cx="42" cy="14" r="5" />
          <circle cx="26" cy="40" r="6" />
          <circle cx="54" cy="30" r="5" />
          <path d="M35 28 C28 24, 24 28, 30 33" />
          <path d="M48 45 C56 42, 60 47, 52 51" />
        </svg>
      </div>

      <!-- Thông tin 2 bên gia đình -->
      <div class="font-serif-formal grid grid-cols-2 gap-3 text-[15px] leading-snug text-[#1A1A1A] sm:gap-5 sm:text-[17px]">
        <div>
          <p class="font-bold tracking-wider text-[#7C2D2D]">{{ config.leftFamily.label }}</p>
          <p class="mt-1.5 font-bold">{{ config.leftFamily.father }}</p>
          <p class="font-bold">{{ config.leftFamily.mother }}</p>
          <p class="mt-1.5 font-semibold italic text-[#2D2D2D]">{{ config.leftFamily.address }}</p>
        </div>
        <div>
          <p class="font-bold tracking-wider text-[#7C2D2D]">{{ config.rightFamily.label }}</p>
          <p class="mt-1.5 font-bold">{{ config.rightFamily.father }}</p>
          <p class="font-bold">{{ config.rightFamily.mother }}</p>
          <p class="mt-1.5 font-semibold italic text-[#2D2D2D]">{{ config.rightFamily.address }}</p>
        </div>
      </div>

      <!-- Tên lễ & Cô dâu Chú rể -->
      <div class="my-8">
        <p class="font-serif-formal text-base font-bold tracking-[0.12em] text-[#222] uppercase sm:text-lg">
          TRÂN TRỌNG BÁO TIN
        </p>
        <p class="font-serif-formal mt-1 text-lg font-bold tracking-[0.1em] text-[#111] uppercase sm:text-xl">
          {{ config.eventTitle }}
        </p>

        <div class="mt-6">
          <h2 class="font-script text-[42px] leading-tight font-bold text-[#7C2D2D] sm:text-[54px]">
            {{ config.firstPerson.name }}
          </h2>
          <p class="font-serif-formal mt-1 text-base font-bold text-[#222] sm:text-lg">
            {{ config.firstPerson.title }}
          </p>
        </div>

        <!-- Biểu tượng đôi nhẫn cưới -->
        <div class="my-3 flex justify-center text-[#7C2D2D]">
          <svg class="h-12 w-16" viewBox="0 0 80 50" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="31" cy="28" r="13" />
            <circle cx="49" cy="28" r="13" />
            <polygon points="49,9 54,14 49,17 44,14" fill="currentColor" stroke="none" />
          </svg>
        </div>

        <div>
          <h2 class="font-script text-[42px] leading-tight font-bold text-[#7C2D2D] sm:text-[54px]">
            {{ config.secondPerson.name }}
          </h2>
          <p class="font-serif-formal mt-1 text-base font-bold text-[#222] sm:text-lg">
            {{ config.secondPerson.title }}
          </p>
        </div>
      </div>

      <!-- Hôn lễ tại tư gia -->
      <div class="font-serif-formal border-t border-[#E2D5CE] pt-5 text-[#1A1A1A]">
        <p class="text-sm font-bold tracking-[0.12em] uppercase sm:text-base">
          HÔN LỄ ĐƯỢC CỬ HÀNH TẠI TƯ GIA
        </p>
        <p class="mt-1.5 text-lg font-bold sm:text-xl">
          VÀO LÚC <span class="text-[#7C2D2D]">{{ config.homeCeremony.timeAndDay }}</span>
        </p>
        <p class="mt-1 text-2xl font-bold tracking-[0.16em] text-[#7C2D2D] sm:text-3xl">
          {{ config.homeCeremony.date }}
        </p>
        <p class="mt-1.5 text-sm font-semibold tracking-wide text-[#2D2D2D] sm:text-base">
          {{ config.homeCeremony.lunarDate }}
        </p>
      </div>
    </article>

    <!-- TỜ 2: THIỆP MỜI TIỆC (KHUNG VÒM ARCH) -->
    <article
      class="arch-card relative flex flex-col justify-between overflow-hidden border border-[#8E7C74]/65 bg-white px-5 pt-20 pb-12 text-center shadow-sm sm:px-10"
    >
      <div class="relative z-10">
        <p class="font-serif-formal text-lg font-bold tracking-[0.14em] text-[#1A1A1A] uppercase sm:text-xl">
          TRÂN TRỌNG KÍNH MỜI
        </p>

        <!-- Tên khách mời -->
        <div class="mx-auto mt-4 mb-6 max-w-xs border-b-2 border-dotted border-[#8E7C74] pb-1.5">
          <p class="font-serif-formal min-h-8 text-2xl font-bold italic text-[#7C2D2D] sm:text-3xl">
            {{ guestName || 'Quý Khách & Gia Đình' }}
          </p>
        </div>

        <p class="font-serif-formal text-sm font-bold tracking-[0.08em] text-[#1A1A1A] uppercase sm:text-base">
          ĐẾN DỰ BUỔI TIỆC CHUNG VUI CÙNG GIA ĐÌNH CHÚNG TÔI TẠI
        </p>
        <p class="font-serif-formal mt-2 text-base font-bold tracking-[0.16em] text-[#333] uppercase">
          NHÀ HÀNG
        </p>

        <h1 class="font-serif-formal mt-2 text-2xl font-bold tracking-wide text-[#7C2D2D] sm:text-[32px]">
          {{ config.banquet.venueName }}
        </h1>
        <p class="font-serif-formal mt-2 text-base font-bold tracking-wider text-[#111] uppercase sm:text-lg">
          {{ config.banquet.address }}
        </p>
      </div>

      <!-- Thời gian đãi tiệc -->
      <div class="relative z-10 my-8 font-serif-formal">
        <p class="text-lg font-bold tracking-wider text-[#1A1A1A] sm:text-xl">
          VÀO LÚC <span class="text-[#7C2D2D]">{{ config.banquet.timeAndDay }}</span>
        </p>
        <div class="mt-2 flex items-center justify-center gap-3 text-4xl font-bold tracking-wider text-[#7C2D2D] sm:text-5xl">
          <span>{{ config.banquet.dateParts[0] }}</span>
          <span class="text-2xl font-semibold text-[#8E7C74]">|</span>
          <span>{{ config.banquet.dateParts[1] }}</span>
          <span class="text-2xl font-semibold text-[#8E7C74]">|</span>
          <span>{{ config.banquet.dateParts[2] }}</span>
        </div>
        <p class="mt-2.5 text-sm font-semibold tracking-wide text-[#2D2D2D] sm:text-base">
          {{ config.banquet.lunarDate }}
        </p>
      </div>

      <!-- Lời cảm ơn & giờ đón khách -->
      <div class="relative z-10 font-serif-formal">
        <p class="text-sm leading-relaxed font-bold tracking-wider text-[#1A1A1A] uppercase sm:text-base">
          SỰ HIỆN DIỆN CỦA QUÝ KHÁCH<br />
          LÀ NIỀM VINH HẠNH CHO GIA ĐÌNH CHÚNG TÔI
        </p>
        <p class="mt-5 text-sm font-bold italic tracking-widest text-[#7C2D2D] sm:text-base">
          {{ config.banquet.schedule }}
        </p>
      </div>

      <!-- Họa tiết hoa góc dưới trái -->
      <svg
        class="pointer-events-none absolute -bottom-3 -left-3 h-40 w-32 text-[#7C2D2D]/85"
        viewBox="0 0 120 150"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
      >
        <path d="M12 148 C25 110, 42 75, 68 38" stroke-linecap="round" />
        <path d="M22 128 C48 115, 72 104, 96 90" stroke-linecap="round" />
        <path d="M16 142 C12 105, 18 72, 28 45" stroke-linecap="round" />
        <circle cx="70" cy="34" r="9" />
        <circle cx="96" cy="88" r="11" />
        <circle cx="29" cy="42" r="8" />
        <circle cx="52" cy="76" r="7" />
      </svg>
    </article>
  </section>
</template>