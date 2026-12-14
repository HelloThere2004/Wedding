const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export async function submitRsvp(payload) {
  if (!API_BASE) {
    throw new Error('Chưa cấu hình VITE_API_BASE_URL trong file .env');
  }
  const res = await fetch(`${API_BASE}/rsvp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gửi xác nhận thất bại.');
  return data;
}

export async function fetchWishes(side = '') {
  if (!API_BASE) return [];
  const query = side ? `?side=${encodeURIComponent(side)}` : '';
  const res = await fetch(`${API_BASE}/wishes${query}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Không thể tải lời chúc.');
  return data.data || [];
}

export async function fetchAdminRsvps(adminKey) {
  if (!API_BASE) throw new Error('Chưa cấu hình VITE_API_BASE_URL');
  const res = await fetch(`${API_BASE}/admin/rsvps`, {
    headers: { 'x-admin-key': adminKey },
  });
  const data = await res.json();
  if (res.status === 401) throw new Error('Sai mật khẩu quản trị (ADMIN_KEY).');
  if (!res.ok) throw new Error(data.message || 'Không thể tải danh sách khách mời.');
  return data;
}

export async function deleteAdminRsvp(adminKey, sk) {
  if (!API_BASE) throw new Error('Chưa cấu hình VITE_API_BASE_URL');
  const res = await fetch(`${API_BASE}/admin/rsvps?sk=${encodeURIComponent(sk)}`, {
    method: 'DELETE',
    headers: { 'x-admin-key': adminKey },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Xóa bản ghi thất bại.');
  return data;
}