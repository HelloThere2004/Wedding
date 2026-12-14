<script setup>
import { ref, computed, onMounted } from 'vue';
import { fetchAdminRsvps, deleteAdminRsvp } from '../services/api';

const STORAGE_KEY = 'wedding_admin_key';

const adminKey = ref(sessionStorage.getItem(STORAGE_KEY) || '');
const isAuthenticated = ref(false);
const loading = ref(false);
const errorMsg = ref('');

const items = ref([]);
const summary = ref({
  nhaGai: { responses: 0, attendingGuests: 0 },
  nhaTrai: { responses: 0, attendingGuests: 0 },
});

// Bộ lọc
const filterSide = ref('all');
const filterAttendance = ref('all');
const searchQuery = ref('');

// Công cụ tạo link mời nhanh
const linkGuestName = ref('');
const linkSide = ref('nha-gai');
const linkLocked = ref(true);
const copied = ref(false);

const generatedLink = computed(() => {
  const origin = window.location.origin;
  const params = new URLSearchParams();
  if (linkGuestName.value.trim()) {
    params.set('guest', linkGuestName.value.trim());
  }
  if (linkLocked.value) {
    params.set('lock', '1');
  }
  const qs = params.toString();
  return `${origin}/${linkSide.value}${qs ? `?${qs}` : ''}`;
});

const copyGeneratedLink = async () => {
  try {
    await navigator.clipboard.writeText(generatedLink.value);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    errorMsg.value = 'Không thể copy tự động, hãy bôi đen link để copy.';
  }
};

// Tính toán thống kê
const totalAttending = computed(
  () => summary.value.nhaGai.attendingGuests + summary.value.nhaTrai.attendingGuests
);
const totalAbsent = computed(() => items.value.filter((i) => i.attendance === 'no').length);

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  return items.value.filter((item) => {
    if (filterSide.value !== 'all' && item.side !== filterSide.value) return false;
    if (filterAttendance.value !== 'all' && item.attendance !== filterAttendance.value) return false;
    if (q) {
      const target = `${item.name || ''} ${item.phone || ''} ${item.wish || ''}`.toLowerCase();
      if (!target.includes(q)) return false;
    }
    return true;
  });
});

const loadData = async () => {
  if (!adminKey.value.trim()) {
    errorMsg.value = 'Vui lòng nhập mật khẩu quản trị.';
    return;
  }
  loading.value = true;
  errorMsg.value = '';
  try {
    const res = await fetchAdminRsvps(adminKey.value.trim());
    items.value = res.data || [];
    summary.value = res.summary || {
      nhaGai: { responses: 0, attendingGuests: 0 },
      nhaTrai: { responses: 0, attendingGuests: 0 },
    };
    sessionStorage.setItem(STORAGE_KEY, adminKey.value.trim());
    isAuthenticated.value = true;
  } catch (err) {
    errorMsg.value = err.message;
    isAuthenticated.value = false;
    sessionStorage.removeItem(STORAGE_KEY);
  } finally {
    loading.value = false;
  }
};

const logout = () => {
  sessionStorage.removeItem(STORAGE_KEY);
  adminKey.value = '';
  isAuthenticated.value = false;
  items.value = [];
};

const handleDelete = async (item) => {
  if (!confirm(`Xóa bản ghi của "${item.name}"?`)) return;
  try {
    await deleteAdminRsvp(adminKey.value.trim(), item.SK);
    await loadData();
  } catch (err) {
    alert(err.message);
  }
};

const exportCsv = () => {
  const headers = ['Thời gian', 'Bên mời', 'Họ tên', 'Số điện thoại', 'Trạng thái', 'Số khách', 'Lời chúc'];
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;

  const rows = filteredItems.value.map((i) => [
    new Date(i.createdAt).toLocaleString('vi-VN'),
    i.side === 'nha-gai' ? 'Nhà Gái (Sen Vàng)' : 'Nhà Trai (Riverside)',
    i.name,
    i.phone ? `'${i.phone}` : '',
    i.attendance === 'yes' ? 'Tham dự' : 'Vắng mặt',
    i.guestsCount || 0,
    i.wish || '',
  ]);

  // Thêm \uFEFF (UTF-8 BOM) để Microsoft Excel mở không bị lỗi font tiếng Việt
  const csvContent =
    '\uFEFF' + [headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `danh-sach-khach-moi-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

onMounted(() => {
  if (adminKey.value) loadData();
});
</script>

<template>
  <main class="min-h-screen bg-[#FAF7F2] px-4 py-8 text-[#2B2B2B]">
    <!-- MÀN HÌNH ĐĂNG NHẬP -->
    <div v-if="!isAuthenticated" class="mx-auto mt-16 max-w-md rounded-2xl border border-[#E5D9D2] bg-white p-8 shadow-xs">
      <p class="font-serif-formal text-center text-xs tracking-[0.2em] text-[#8E7C74] uppercase">
        MINH PHƯƠNG &amp; BÌNH CA
      </p>
      <h1 class="font-serif-formal mt-1 text-center text-3xl font-semibold text-[#7C2D2D]">
        Quản Lý Khách Mời
      </h1>

      <form class="mt-6 space-y-4" @submit.prevent="loadData">
        <div>
          <label class="mb-1 block text-sm font-medium text-[#444]">Mật khẩu quản trị (ADMIN_KEY)</label>
          <input
            v-model="adminKey"
            type="password"
            required
            placeholder="Nhập ADMIN_KEY đã cấu hình trên Lambda..."
            class="w-full rounded-lg border border-[#D8CBC4] px-3.5 py-2.5 text-sm outline-none focus:border-[#7C2D2D]"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-full bg-[#7C2D2D] py-2.5 text-sm font-medium text-white transition hover:bg-[#632222] disabled:opacity-60"
        >
          {{ loading ? 'Đang xác thực...' : 'Đăng nhập' }}
        </button>

        <p v-if="errorMsg" class="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-700">
          {{ errorMsg }}
        </p>
      </form>
    </div>

    <!-- DASHBOARD QUẢN TRỊ -->
    <div v-else class="mx-auto max-w-6xl space-y-6">
      <!-- Header -->
      <header class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5D9D2] pb-4">
        <div>
          <h1 class="font-serif-formal text-3xl font-semibold text-[#7C2D2D]">Quản Lý RSVP &amp; Chốt Bàn</h1>
          <p class="text-sm text-[#666]">Tổng hợp khách xác nhận tham dự hai bên gia đình</p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="rounded-full border border-[#D8CBC4] bg-white px-4 py-2 text-xs font-medium hover:border-[#7C2D2D] sm:text-sm"
            @click="loadData"
          >
            {{ loading ? 'Đang tải...' : 'Làm mới' }}
          </button>
          <button
            type="button"
            class="rounded-full bg-[#7C2D2D] px-4 py-2 text-xs font-medium text-white hover:bg-[#632222] sm:text-sm"
            @click="exportCsv"
          >
            Xuất Excel (.csv)
          </button>
          <button
            type="button"
            class="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-medium text-red-700 hover:bg-red-100 sm:text-sm"
            @click="logout"
          >
            Đăng xuất
          </button>
        </div>
      </header>

      <!-- Thẻ thống kê -->
      <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-xl border border-[#E5D9D2] bg-white p-5">
          <p class="text-xs font-medium tracking-wider text-[#8E7C74] uppercase">Nhà Gái (Sen Vàng - 01/01)</p>
          <p class="mt-2 font-serif-formal text-3xl font-bold text-[#7C2D2D]">
            {{ summary.nhaGai.attendingGuests }} <span class="text-base font-normal text-[#555]">khách</span>
          </p>
          <p class="mt-1 text-xs text-[#666]">
            ~{{ Math.ceil(summary.nhaGai.attendingGuests / 10) }} bàn (10 người/bàn) · {{ summary.nhaGai.responses }} phản hồi
          </p>
        </div>

        <div class="rounded-xl border border-[#E5D9D2] bg-white p-5">
          <p class="text-xs font-medium tracking-wider text-[#8E7C74] uppercase">Nhà Trai (Riverside - 02/01)</p>
          <p class="mt-2 font-serif-formal text-3xl font-bold text-[#7C2D2D]">
            {{ summary.nhaTrai.attendingGuests }} <span class="text-base font-normal text-[#555]">khách</span>
          </p>
          <p class="mt-1 text-xs text-[#666]">
            ~{{ Math.ceil(summary.nhaTrai.attendingGuests / 10) }} bàn (10 người/bàn) · {{ summary.nhaTrai.responses }} phản hồi
          </p>
        </div>

        <div class="rounded-xl border border-[#E5D9D2] bg-white p-5">
          <p class="text-xs font-medium tracking-wider text-[#8E7C74] uppercase">Tổng khách tham dự</p>
          <p class="mt-2 font-serif-formal text-3xl font-bold text-emerald-700">
            {{ totalAttending }} <span class="text-base font-normal text-[#555]">người</span>
          </p>
          <p class="mt-1 text-xs text-[#666]">Tổng {{ items.length }} lượt gửi form</p>
        </div>

        <div class="rounded-xl border border-[#E5D9D2] bg-white p-5">
          <p class="text-xs font-medium tracking-wider text-[#8E7C74] uppercase">Xin phép vắng mặt</p>
          <p class="mt-2 font-serif-formal text-3xl font-bold text-[#666]">
            {{ totalAbsent }} <span class="text-base font-normal text-[#555]">lượt</span>
          </p>
          <p class="mt-1 text-xs text-[#666]">Có thể gửi lời chúc từ xa</p>
        </div>
      </section>

      <!-- Công cụ tạo link thiệp mời cá nhân hóa -->
      <section class="rounded-2xl border border-[#E5D9D2] bg-white p-5">
        <h2 class="font-serif-formal text-xl font-semibold text-[#7C2D2D]">Tạo nhanh link thiệp mời cá nhân hóa</h2>
        <div class="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
          <input
            v-model="linkGuestName"
            type="text"
            placeholder="Nhập tên khách (VD: Anh Minh & Gia Đình)"
            class="rounded-lg border border-[#D8CBC4] px-3 py-2 text-sm outline-none focus:border-[#7C2D2D] md:col-span-4"
          />
          <select
            v-model="linkSide"
            class="rounded-lg border border-[#D8CBC4] bg-white px-3 py-2 text-sm outline-none focus:border-[#7C2D2D] md:col-span-3"
          >
            <option value="nha-gai">Thiệp Nhà Gái (Vu Quy)</option>
            <option value="nha-trai">Thiệp Nhà Trai (Tân Hôn)</option>
          </select>
          <label class="flex items-center gap-2 text-xs text-[#555] md:col-span-2">
            <input v-model="linkLocked" type="checkbox" class="accent-[#7C2D2D]" />
            Ẩn nút đổi thiệp
          </label>
          <button
            type="button"
            class="rounded-lg bg-[#7C2D2D] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#632222] md:col-span-3"
            @click="copyGeneratedLink"
          >
            {{ copied ? 'Đã copy link!' : 'Copy link gửi khách' }}
          </button>
        </div>
        <p class="mt-2 truncate rounded-md bg-[#FAF7F2] px-3 py-1.5 font-mono text-xs text-[#666]">
          {{ generatedLink }}
        </p>
      </section>

      <!-- Bộ lọc danh sách -->
      <section class="flex flex-wrap items-center gap-3">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Tìm theo tên, SĐT, lời chúc..."
          class="min-w-[220px] flex-1 rounded-lg border border-[#D8CBC4] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#7C2D2D]"
        />
        <select
          v-model="filterSide"
          class="rounded-lg border border-[#D8CBC4] bg-white px-3 py-2 text-sm outline-none focus:border-[#7C2D2D]"
        >
          <option value="all">Tất cả hai bên</option>
          <option value="nha-gai">Chỉ Nhà Gái</option>
          <option value="nha-trai">Chỉ Nhà Trai</option>
        </select>
        <select
          v-model="filterAttendance"
          class="rounded-lg border border-[#D8CBC4] bg-white px-3 py-2 text-sm outline-none focus:border-[#7C2D2D]"
        >
          <option value="all">Mọi trạng thái</option>
          <option value="yes">Chắc chắn tham dự</option>
          <option value="no">Xin phép vắng mặt</option>
        </select>
      </section>

      <!-- Bảng danh sách khách -->
      <section class="overflow-hidden rounded-2xl border border-[#E5D9D2] bg-white shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead class="border-b border-[#E5D9D2] bg-[#FAF7F2] text-xs tracking-wider text-[#666] uppercase">
              <tr>
                <th class="px-4 py-3">Khách mời</th>
                <th class="px-4 py-3">Bên mời</th>
                <th class="px-4 py-3">Trạng thái</th>
                <th class="px-4 py-3 text-center">Số người</th>
                <th class="px-4 py-3">Lời chúc</th>
                <th class="px-4 py-3">Thời gian</th>
                <th class="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#F0E6E0]">
              <tr v-if="!filteredItems.length">
                <td colspan="7" class="px-4 py-10 text-center text-sm italic text-[#888]">
                  Chưa có dữ liệu phù hợp với bộ lọc.
                </td>
              </tr>
              <tr v-for="item in filteredItems" :key="item.SK" class="hover:bg-[#FDFBF7]">
                <td class="px-4 py-3 align-top">
                  <p class="font-medium text-[#222]">{{ item.name }}</p>
                  <p v-if="item.phone" class="text-xs text-[#777]">{{ item.phone }}</p>
                </td>
                <td class="px-4 py-3 align-top">
                  <span
                    :class="[
                      'inline-block rounded-full px-2.5 py-0.5 text-xs font-medium',
                      item.side === 'nha-gai'
                        ? 'bg-rose-50 text-[#7C2D2D]'
                        : 'bg-amber-50 text-amber-800',
                    ]"
                  >
                    {{ item.side === 'nha-gai' ? 'Nhà Gái' : 'Nhà Trai' }}
                  </span>
                </td>
                <td class="px-4 py-3 align-top">
                  <span
                    :class="[
                      'inline-block rounded-full px-2.5 py-0.5 text-xs font-medium',
                      item.attendance === 'yes'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-gray-100 text-gray-600',
                    ]"
                  >
                    {{ item.attendance === 'yes' ? 'Tham dự' : 'Vắng mặt' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-center align-top font-semibold text-[#7C2D2D]">
                  {{ item.guestsCount || 0 }}
                </td>
                <td class="max-w-xs px-4 py-3 align-top text-xs leading-relaxed text-[#444]">
                  {{ item.wish || '—' }}
                </td>
                <td class="whitespace-nowrap px-4 py-3 align-top text-xs text-[#777]">
                  {{ new Date(item.createdAt).toLocaleString('vi-VN') }}
                </td>
                <td class="px-4 py-3 text-right align-top">
                  <button
                    type="button"
                    class="rounded-md px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                    @click="handleDelete(item)"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </main>
</template>