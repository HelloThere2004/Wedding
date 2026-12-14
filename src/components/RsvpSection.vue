<script setup>
import { ref, onMounted, watch } from 'vue';
import { submitRsvp, fetchWishes } from '../services/api';

const props = defineProps({
  sideKey: { type: String, required: true },
  initialGuestName: { type: String, default: '' },
});

const form = ref({
  name: props.initialGuestName,
  phone: '',
  attendance: 'yes',
  guestsCount: 1,
  wish: '',
});

const submitting = ref(false);
const feedback = ref({ type: '', text: '' });
const wishes = ref([]);
const loadingWishes = ref(false);

const loadWishes = async () => {
  loadingWishes.value = true;
  try {
    wishes.value = await fetchWishes(props.sideKey);
  } catch (err) {
    console.error(err);
  } finally {
    loadingWishes.value = false;
  }
};

const handleSubmit = async () => {
  feedback.value = { type: '', text: '' };
  submitting.value = true;
  try {
    const res = await submitRsvp({
      ...form.value,
      side: props.sideKey,
    });
    feedback.value = { type: 'success', text: res.message };
    if (form.value.wish.trim()) {
      wishes.value.unshift(res.data);
    }
    form.value.wish = '';
  } catch (err) {
    feedback.value = { type: 'error', text: err.message };
  } finally {
    submitting.value = false;
  }
};

watch(() => props.sideKey, loadWishes);
watch(
  () => props.initialGuestName,
  (val) => {
    if (val && !form.value.name) form.value.name = val;
  }
);
onMounted(loadWishes);
</script>

<template>
  <section class="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-2">
    <!-- Form RSVP -->
    <div class="rounded-2xl border border-[#DFCFC6] bg-white p-6 shadow-xs sm:p-8">
      <p class="font-serif-formal text-center text-base font-bold tracking-[0.16em] text-[#6E5D55] uppercase">
        XÁC NHẬN THAM DỰ
      </p>
      <h3 class="font-serif-formal mt-1 text-center text-2xl font-bold text-[#7C2D2D] sm:text-3xl">
        RSVP &amp; Gửi Lời Chúc
      </h3>

      <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
        <div>
          <label class="mb-1.5 block text-base font-semibold text-[#222]">Họ và tên *</label>
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="Nhập tên của bạn..."
            class="w-full rounded-lg border border-[#CBBAB1] px-4 py-3 text-base font-medium text-[#1A1A1A] outline-none focus:border-[#7C2D2D]"
          />
        </div>

        <div>
          <label class="mb-1.5 block text-base font-semibold text-[#222]">Số điện thoại (không bắt buộc)</label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="Để gia đình tiện liên hệ đón tiếp"
            class="w-full rounded-lg border border-[#CBBAB1] px-4 py-3 text-base font-medium text-[#1A1A1A] outline-none focus:border-[#7C2D2D]"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            :class="[
              'rounded-lg border py-3 text-base font-semibold transition',
              form.attendance === 'yes'
                ? 'border-[#7C2D2D] bg-[#7C2D2D] text-white'
                : 'border-[#CBBAB1] bg-white text-[#222]',
            ]"
            @click="form.attendance = 'yes'"
          >
            Chắc chắn tham dự
          </button>
          <button
            type="button"
            :class="[
              'rounded-lg border py-3 text-base font-semibold transition',
              form.attendance === 'no'
                ? 'border-[#7C2D2D] bg-[#7C2D2D] text-white'
                : 'border-[#CBBAB1] bg-white text-[#222]',
            ]"
            @click="form.attendance = 'no'"
          >
            Xin phép vắng mặt
          </button>
        </div>

        <div v-if="form.attendance === 'yes'">
          <label class="mb-1.5 block text-base font-semibold text-[#222]">Số người tham dự</label>
          <select
            v-model.number="form.guestsCount"
            class="w-full rounded-lg border border-[#CBBAB1] bg-white px-4 py-3 text-base font-medium text-[#1A1A1A] outline-none focus:border-[#7C2D2D]"
          >
            <option v-for="n in 6" :key="n" :value="n">{{ n }} người</option>
          </select>
        </div>

        <div>
          <label class="mb-1.5 block text-base font-semibold text-[#222]">Lời chúc gửi cô dâu &amp; chú rể</label>
          <textarea
            v-model="form.wish"
            rows="3"
            placeholder="Viết đôi lời chúc phúc..."
            class="w-full rounded-lg border border-[#CBBAB1] px-4 py-3 text-base font-medium text-[#1A1A1A] outline-none focus:border-[#7C2D2D]"
          />
        </div>

        <button
          type="submit"
          :disabled="submitting"
          class="w-full rounded-full bg-[#7C2D2D] py-3.5 text-base font-semibold text-white transition hover:bg-[#632222] disabled:opacity-60"
        >
          {{ submitting ? 'Đang gửi...' : 'Gửi xác nhận' }}
        </button>

        <p
          v-if="feedback.text"
          :class="[
            'rounded-lg px-4 py-2.5 text-center text-base font-semibold',
            feedback.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-700',
          ]"
        >
          {{ feedback.text }}
        </p>
      </form>
    </div>

    <!-- Sổ lưu bút lời chúc -->
    <div class="flex flex-col rounded-2xl border border-[#DFCFC6] bg-white p-6 shadow-xs sm:p-8">
      <p class="font-serif-formal text-center text-base font-bold tracking-[0.16em] text-[#6E5D55] uppercase">
        SỔ LƯU BÚT
      </p>
      <h3 class="font-serif-formal mt-1 text-center text-2xl font-bold text-[#7C2D2D] sm:text-3xl">
        Lời Chúc Từ Khách Mời
      </h3>

      <div class="mt-6 max-h-[440px] flex-1 space-y-3.5 overflow-y-auto pr-1">
        <p v-if="loadingWishes" class="py-8 text-center text-base font-medium text-[#666]">
          Đang tải lời chúc...
        </p>
        <p v-else-if="!wishes.length" class="py-8 text-center text-base font-medium italic text-[#666]">
          Hãy là người đầu tiên gửi lời chúc đến Minh Phương &amp; Bình Ca!
        </p>
        <div
          v-for="item in wishes"
          :key="item.id"
          class="rounded-xl border border-[#E8DCD5] bg-[#FDFBF7] p-4"
        >
          <div class="flex items-center justify-between gap-2">
            <p class="text-base font-bold text-[#7C2D2D]">{{ item.name }}</p>
            <span class="text-sm font-medium text-[#666]">
              {{ new Date(item.createdAt).toLocaleDateString('vi-VN') }}
            </span>
          </div>
          <p class="mt-1.5 text-base leading-relaxed font-medium text-[#1A1A1A]">{{ item.wish }}</p>
        </div>
      </div>
    </div>
  </section>
</template>