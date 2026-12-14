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