const FAMILIES = {
  nhaGai: {
    label: 'NHÀ GÁI',
    father: 'Ông: Lê Công Danh',
    mother: 'Bà: Trần Thị Ngọc Hương',
    address: '83B, N8, khu phố Bình Thành, P. Trấn Biên, TP. Đồng Nai',
  },
  nhaTrai: {
    label: 'NHÀ TRAI',
    father: 'Ông: Nguyễn Văn Hảo',
    mother: 'Bà: Hồ Ngọc Lệ',
    address: '47 Trần Thị Liền, xã Nhà Bè, TP. Hồ Chí Minh',
  },
};

const COUPLE = {
  bride: { name: 'Lê Ngọc Minh Phương', title: 'Quý Nữ' },
  groom: { name: 'Nguyễn Bình Ca', title: 'Út Nam' },
};

export const WEDDING_SIDES = {
  'nha-gai': {
    key: 'nha-gai',
    tabLabel: 'Thiệp Nhà Gái (Vu Quy)',
    eventTitle: 'LỄ VU QUY CỦA CON CHÚNG TÔI',
    // Nếu dùng chung 1 tấm ảnh cưới cho cả 2 trang thì đổi 2 bên cùng tên file
    heroImage: '/images/anh-cuoi.jpg',
    heroSubtitle: 'Save The Date · 01 . 01 . 2027',
    leftFamily: FAMILIES.nhaGai,
    rightFamily: FAMILIES.nhaTrai,
    firstPerson: COUPLE.bride,
    secondPerson: COUPLE.groom,
    homeCeremony: {
      timeAndDay: '06:30 - THỨ BẢY',
      date: '02 . 01 . 2027',
      lunarDate: '(NHẰM NGÀY 25 THÁNG 11 NĂM BÍNH NGỌ)',
    },
    banquet: {
      venueName: 'GOLDEN LOTUS - SẢNH TULIP',
      venueSubName: 'Trung Tâm Hội Nghị Tiệc Cưới Sen Vàng',
      address: '105B, HÀ HUY GIÁP, P. TRẤN BIÊN, TP. ĐỒNG NAI',
      timeAndDay: '11:00 - THỨ SÁU',
      dateParts: ['01', '01', '2027'],
      lunarDate: '(NHẰM NGÀY 24 THÁNG 11 NĂM BÍNH NGỌ)',
      schedule: 'ĐÓN KHÁCH 11:00 - KHAI TIỆC 12:00',
      isoDate: '2027-01-01T11:00:00+07:00',
      mapImage: '/images/map-nha-gai.jpg',
      googleMapsEmbedUrl:
        'https://maps.google.com/maps?q=Trung+T%C3%A2m+H%E1%BB%99i+Ngh%E1%BB%8B+Ti%E1%BB%87c+C%C6%B0%E1%BB%9Bi+Sen+V%C3%A0ng+105B+H%C3%A0+Huy+Gi%C3%A1p+%C4%90%E1%BB%93ng+Nai&t=&z=16&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Trung+Tâm+Hội+Nghị+Tiệc+Cưới+Sen+Vàng+105B+Hà+Huy+Giáp+Đồng+Nai',
    },
  },
  'nha-trai': {
    key: 'nha-trai',
    tabLabel: 'Thiệp Nhà Trai (Tân Hôn)',
    eventTitle: 'LỄ TÂN HÔN CỦA CON CHÚNG TÔI',
    heroImage: '/images/anh-cuoi.jpg',
    heroSubtitle: 'Save The Date · 02 . 01 . 2027',
    leftFamily: FAMILIES.nhaTrai,
    rightFamily: FAMILIES.nhaGai,
    firstPerson: COUPLE.groom,
    secondPerson: COUPLE.bride,
    homeCeremony: {
      timeAndDay: '09:00 - THỨ BẢY',
      date: '02 . 01 . 2027',
      lunarDate: '(NHẰM NGÀY 25 THÁNG 11 NĂM BÍNH NGỌ)',
    },
    banquet: {
      venueName: 'RIVERSIDE PALACE - SẢNH SEINE',
      venueSubName: 'Trung Tâm Hội Nghị Tiệc Cưới Riverside Palace',
      address: '360D BẾN VÂN ĐỒN, P. VĨNH HỘI, TP. HỒ CHÍ MINH',
      timeAndDay: '11:00 - THỨ BẢY',
      dateParts: ['02', '01', '2027'],
      lunarDate: '(NHẰM NGÀY 25 THÁNG 11 NĂM BÍNH NGỌ)',
      schedule: 'ĐÓN KHÁCH 11:00 - KHAI TIỆC 12:00',
      isoDate: '2027-01-02T11:00:00+07:00',
      mapImage: '/images/map-nha-trai.jpg',
      googleMapsEmbedUrl:
        'https://maps.google.com/maps?q=Riverside+Palace+360D+B%E1%BA%BFn+V%C3%A2n+%C4%90%E1%BB%93n+H%E1%BB%93+Ch%C3%AD+Minh&t=&z=16&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Riverside+Palace+360D+Bến+Vân+Đồn+Hồ+Chí+Minh',
    },
  },
};