/* ==========================================================================
   script.js — Dữ liệu & render động cho TIÊU CỰ Camera Store (bản Bootstrap)
   Toàn bộ dữ liệu máy ảnh nằm trong mảng DS_MAY_ANH bên dưới (không còn nằm
   rải rác trong từng file HTML nữa). Mỗi trang chỉ cần 1 khung HTML rỗng có
   id, các hàm render*() trong file này sẽ tự đổ dữ liệu vào.
   ========================================================================== */

const DS_MAY_ANH = [
  {
    "id": "fuji-xt30iii",
    "brand": "Fujifilm",
    "name": "X-T30 III",
    "image": "assets/images/photo/xt30iii.webp",
    "type": "Mirrorless APS-C",
    "price": 23500000,
    "sale": true,
    "releaseYear": 2024,
    "sensor": "APS-C X-Trans CMOS 4",
    "resolutionMP": 26.1,
    "isoRange": "160 – 12,800",
    "afPoints": 425,
    "videoMax": "4K 30p",
    "stabilization": "Không có IBIS",
    "viewfinder": "OLED 2.36 triệu điểm",
    "screen": "3.0\" lật cảm ứng",
    "burstRate": "8 fps",
    "battery": "~390 kiểu ảnh",
    "weight": "378 g",
    "mount": "Fujifilm X",
    "cardSlots": "1× SD UHS-I",
    "originalPrice": 26500000,
    "description": "X-T30 III là lựa chọn khởi đầu lý tưởng cho ai muốn trải nghiệm hệ màu phim Fujifilm trong một thân máy nhỏ gọn, nhẹ nhàng.",
    "highlights": [
      "Nhỏ gọn, dễ mang theo",
      "Mô phỏng màu phim cổ điển",
      "Giá tốt cho người mới"
    ]
  },
  {
    "id": "fuji-gfx100rf",
    "brand": "Fujifilm",
    "name": "GFX 100RF",
    "image": "assets/images/photo/gfx100rf.webp",
    "type": "Compact Medium Format",
    "price": 100000000,
    "sale": true,
    "releaseYear": 2025,
    "sensor": "Medium Format BSI CMOS II",
    "resolutionMP": 102.0,
    "isoRange": "80 – 12,800",
    "afPoints": 425,
    "videoMax": "4K 30p",
    "stabilization": "Không có IBIS",
    "viewfinder": "Điện tử rời (tùy chọn)",
    "screen": "3.15\" nghiêng cảm ứng",
    "burstRate": "6 fps",
    "battery": "~820 kiểu ảnh",
    "weight": "735 g",
    "mount": "Ống kính liền 35mm f/4",
    "cardSlots": "1× SD UHS-II",
    "originalPrice": 125000000,
    "description": "GFX 100RF đưa độ phân giải medium format vào một thân máy compact chưa từng có, dành cho nhiếp ảnh gia muốn chi tiết tối đa trong khung hình gọn nhẹ.",
    "highlights": [
      "Cảm biến medium format 102MP",
      "Ống kính liền tiêu cự cố định sắc nét",
      "Bộ lọc hiệu ứng phim cao cấp"
    ]
  },
  {
    "id": "fuji-xe5",
    "brand": "Fujifilm",
    "name": "X-E5",
    "image": "assets/images/photo/xe5.webp",
    "type": "Mirrorless APS-C",
    "price": 9000000,
    "sale": true,
    "releaseYear": 2025,
    "sensor": "APS-C X-Trans CMOS 5 HR",
    "resolutionMP": 40.2,
    "isoRange": "125 – 12,800",
    "afPoints": 425,
    "videoMax": "6.2K 30p",
    "stabilization": "5 trục IBIS, 7 stop",
    "viewfinder": "Không có (tùy chọn rời)",
    "screen": "3.0\" cố định cảm ứng",
    "burstRate": "20 fps (điện tử)",
    "battery": "~310 kiểu ảnh",
    "weight": "445 g",
    "mount": "Fujifilm X",
    "cardSlots": "1× SD UHS-I",
    "originalPrice": 33000000,
    "description": "X-E5 tái hiện phong cách rangefinder cổ điển trong một thân máy mỏng, mang theo cảm biến 40MP mới nhất của Fujifilm.",
    "highlights": [
      "Thân rangefinder mỏng nhẹ",
      "Cảm biến 40MP thế hệ mới",
      "Vòng điều khiển phim đặc trưng"
    ]
  },
  {
    "id": "fuji-xhalf",
    "brand": "Fujifilm",
    "name": "X half",
    "image": "assets/images/photo/xhalf.webp",
    "type": "Compact ống kính liền",
    "price": 11000000,
    "sale": true,
    "releaseYear": 2025,
    "sensor": "1 inch CMOS",
    "resolutionMP": 17.7,
    "isoRange": "200 – 12,800",
    "afPoints": 425,
    "videoMax": "Full HD 30p",
    "stabilization": "Không có IBIS",
    "viewfinder": "Không có",
    "screen": "Kép: 2.4\" dọc + phụ",
    "burstRate": "5 fps",
    "battery": "~880 kiểu ảnh",
    "weight": "240 g",
    "mount": "Ống kính liền 32mm f/2.8 (tương đương)",
    "cardSlots": "1× microSD",
    "originalPrice": 13500000,
    "description": "X half là chiếc compact vui nhộn mô phỏng trải nghiệm chụp máy phim half-frame, hướng đến người dùng trẻ thích chụp đời thường.",
    "highlights": [
      "Thiết kế lấy cảm hứng máy film half-frame",
      "Chế độ chụp 2-in-1 kiểu phim cũ",
      "Cực nhẹ, mang mọi lúc"
    ]
  },
  {
    "id": "fuji-xm5",
    "brand": "Fujifilm",
    "name": "X-M5",
    "image": "assets/images/photo/xm5.webp",
    "type": "Mirrorless APS-C",
    "price": 21000000,
    "sale": false,
    "releaseYear": 2024,
    "sensor": "APS-C X-Trans CMOS 4",
    "resolutionMP": 26.1,
    "isoRange": "160 – 12,800",
    "afPoints": 425,
    "videoMax": "6.2K 30p",
    "stabilization": "Không có IBIS (chỉ điện tử khi quay)",
    "viewfinder": "Không có",
    "screen": "3.0\" lật xoay hoàn toàn",
    "burstRate": "30 fps (điện tử, crop)",
    "battery": "~330 kiểu ảnh",
    "weight": "355 g",
    "mount": "Fujifilm X",
    "cardSlots": "1× SD UHS-I",
    "originalPrice": 23000000,
    "description": "X-M5 nhắm đến người làm nội dung, ưu tiên khả năng quay video 6.2K và màn hình lật xoay hoàn toàn để dễ dàng tự quay.",
    "highlights": [
      "Hướng vlog và sáng tạo nội dung",
      "Quay 6.2K chất lượng cao",
      "Không có khung ngắm, tối ưu gọn nhẹ"
    ]
  },
  {
    "id": "fuji-gfx100sii",
    "brand": "Fujifilm",
    "name": "GFX 100 II",
    "image": "assets/images/photo/gfx100ii.jpg",
    "type": "Mirrorless Medium Format",
    "price": 114000000,
    "sale": false,
    "releaseYear": 2025,
    "sensor": "Medium Format BSI CMOS II",
    "resolutionMP": 102.0,
    "isoRange": "80 – 12,800",
    "afPoints": 425,
    "videoMax": "4K 30p",
    "stabilization": "5 trục IBIS, 8 stop",
    "viewfinder": "OLED 5.76 triệu điểm",
    "screen": "3.2\" lật xoay cảm ứng",
    "burstRate": "8 fps",
    "battery": "~530 kiểu ảnh",
    "weight": "883 g",
    "mount": "Fujifilm G",
    "cardSlots": "2× SD UHS-II",
    "originalPrice": 130000000,
    "description": "GFX 100S II mang độ phân giải medium format vào thân máy nhỏ gọn hơn, phù hợp nhiếp ảnh gia thương mại và phong cảnh cần chi tiết tối đa.",
    "highlights": [
      "102MP medium format cho studio",
      "Chống rung 8 stop hàng đầu",
      "Tốc độ xử lý nhanh hơn thế hệ trước"
    ]
  },
  {
    "id": "sony-a7iv",
    "brand": "Sony",
    "name": "Alpha 7 IV",
    "image": "assets/images/photo/alpha7iv.jpg",
    "type": "Mirrorless Full-frame",
    "price": 39990000,
    "sale": false,
    "releaseYear": 2022,
    "sensor": "Full-frame Exmor R CMOS",
    "resolutionMP": 33.0,
    "isoRange": "100 – 51,200",
    "afPoints": 759,
    "videoMax": "4K 60p 10-bit",
    "stabilization": "5 trục IBIS, 5.5 stop",
    "viewfinder": "OLED 3.68 triệu điểm",
    "screen": "3.0\" lật xoay cảm ứng",
    "burstRate": "10 fps",
    "battery": "~520 kiểu ảnh",
    "weight": "658 g",
    "mount": "Sony E",
    "cardSlots": "2× SD (1 khe UHS-II)",
    "originalPrice": 49990000,
    "description": "Alpha 7 IV là chiếc full-frame đa dụng của Sony, cân bằng giữa chụp ảnh độ phân giải cao và quay video chuyên nghiệp.",
    "highlights": [
      "Lấy nét mắt động vật & chim",
      "Quay video Log dải rộng",
      "Thân máy chống chịu thời tiết"
    ]
  },
  {
    "id": "canon-r6ii",
    "brand": "Canon",
    "name": "EOS R6 Mark II",
    "image": "assets/images/photo/r6m2.webp",
    "type": "Mirrorless Full-frame",
    "price": 52990000,
    "sale": false,
    "releaseYear": 2022,
    "sensor": "Full-frame CMOS",
    "resolutionMP": 24.2,
    "isoRange": "100 – 102,400",
    "afPoints": 1053,
    "videoMax": "4K 60p không crop",
    "stabilization": "5 trục IBIS, 8 stop",
    "viewfinder": "OLED 3.69 triệu điểm",
    "screen": "3.0\" lật xoay cảm ứng",
    "burstRate": "40 fps (màn trập điện tử)",
    "battery": "~760 kiểu ảnh",
    "weight": "670 g",
    "mount": "Canon RF",
    "cardSlots": "2× SD UHS-II",
    "description": "EOS R6 Mark II hướng đến nhiếp ảnh thể thao và động vật hoang dã nhờ tốc độ chụp liên tiếp vượt trội.",
    "highlights": [
      "Tốc độ chụp liên tiếp cực nhanh",
      "Chống rung 8 stop hàng đầu phân khúc",
      "Lấy nét theo chủ thể thông minh"
    ]
  },
  {
    "id": "nikon-z6iii",
    "brand": "Nikon",
    "name": "Z6 III",
    "image": "assets/images/photo/z6m3.webp",
    "type": "Mirrorless Full-frame",
    "price": 54990000,
    "sale": false,
    "releaseYear": 2024,
    "sensor": "Partially-stacked full-frame CMOS",
    "resolutionMP": 24.5,
    "isoRange": "100 – 64,000",
    "afPoints": 273,
    "videoMax": "6K 60p RAW ngoài",
    "stabilization": "5 trục IBIS, 8 stop",
    "viewfinder": "OLED 5.76 triệu điểm, 4000 nits",
    "screen": "3.2\" lật xoay cảm ứng",
    "burstRate": "20 fps (RAW)",
    "battery": "~390 kiểu ảnh",
    "weight": "760 g",
    "mount": "Nikon Z",
    "cardSlots": "1× CFexpress B + 1× SD",
    "description": "Z6 III mang cảm biến bán xếp chồng thế hệ mới của Nikon, giảm hiện tượng rolling shutter khi quay video và chụp liên tiếp.",
    "highlights": [
      "Khung ngắm điện tử sáng nhất phân khúc",
      "Cảm biến bán xếp chồng tốc độ cao",
      "Quay video nội bộ chất lượng cao"
    ]
  },
  {
    "id": "panasonic-s5ii",
    "brand": "Panasonic",
    "name": "Lumix S5 II",
    "image": "assets/images/photo/s5m2.webp",
    "type": "Mirrorless Full-frame",
    "price": 44990000,
    "sale": false,
    "releaseYear": 2023,
    "sensor": "Full-frame CMOS",
    "resolutionMP": 24.2,
    "isoRange": "100 – 51,200",
    "afPoints": 779,
    "videoMax": "6K 30p open-gate",
    "stabilization": "5 trục IBIS, 6.5 stop",
    "viewfinder": "OLED 3.68 triệu điểm",
    "screen": "3.0\" lật xoay cảm ứng",
    "burstRate": "9 fps (AF-C)",
    "battery": "~370 kiểu ảnh",
    "weight": "740 g",
    "mount": "L-Mount",
    "cardSlots": "1× CFexpress B + 1× SD",
    "description": "Lumix S5 II là chiếc hybrid ảnh/video của Panasonic, hấp dẫn với nhà làm phim độc lập nhờ lấy nét theo pha đáng tin cậy.",
    "highlights": [
      "Lấy nét theo pha đầu tiên của dòng S",
      "Quay open-gate linh hoạt dựng dọc",
      "Không giới hạn thời gian quay 4K"
    ]
  },
  {
    "id": "sony-zve10",
    "brand": "Sony",
    "name": "ZV-E10",
    "image": "assets/images/photo/zve10.webp",
    "type": "Mirrorless APS-C",
    "price": 15990000,
    "sale": false,
    "releaseYear": 2021,
    "sensor": "APS-C Exmor CMOS",
    "resolutionMP": 24.2,
    "isoRange": "100 – 51,200",
    "afPoints": 425,
    "videoMax": "4K 30p",
    "stabilization": "Chỉ ổn định điện tử khi quay video",
    "viewfinder": "Không có khung ngắm",
    "screen": "3.0\" lật xoay hoàn toàn",
    "burstRate": "11 fps",
    "battery": "~440 kiểu ảnh",
    "weight": "343 g",
    "mount": "Sony E",
    "cardSlots": "1× SD UHS-I",
    "description": "ZV-E10 được thiết kế riêng cho vlog và sáng tạo nội dung, ưu tiên sự gọn nhẹ và micro chất lượng tốt.",
    "highlights": [
      "Nhẹ nhất trong danh sách, dễ mang theo",
      "Micro định hướng tích hợp cho vlog",
      "Nút chuyển nền xóa phông tức thì"
    ]
  },
  {
    "id": "nikon-d780",
    "brand": "Nikon",
    "name": "D780",
    "image": "assets/images/photo/d780.webp",
    "type": "DSLR Full-frame",
    "price": 45990000,
    "sale": false,
    "releaseYear": 2020,
    "sensor": "Full-frame BSI CMOS",
    "resolutionMP": 24.5,
    "isoRange": "100 – 51,200",
    "afPoints": 51,
    "videoMax": "4K 30p full-width",
    "stabilization": "Không có IBIS",
    "viewfinder": "Quang học, độ phủ 100%",
    "screen": "3.2\" lật cảm ứng",
    "burstRate": "12 fps (Live View)",
    "battery": "~2260 kiểu ảnh",
    "weight": "840 g",
    "mount": "Nikon F",
    "cardSlots": "2× SD UHS-II",
    "description": "D780 dành cho ai vẫn ưa chuộng cảm giác cầm nắm và độ tin cậy của DSLR full-frame, pin dùng được rất lâu.",
    "highlights": [
      "Pin trâu nhất trong danh sách",
      "Kết hợp AF pha quang học và AF Live View",
      "Bền bỉ, chống chịu thời tiết tốt"
    ]
  }
];

/* ---------- Tiện ích dùng chung ---------- */

function dinhDangTien(n) {
  return n.toLocaleString('vi-VN') + ' đ';
}

// Trả về đoạn HTML hiển thị ảnh sản phẩm (dùng <img> nếu có, ô placeholder nếu chưa có ảnh)
function khoiAnh(c, cls) {
  if (c.image) {
    return `<img src="${c.image}" alt="${c.brand} ${c.name}" class="${cls}">`;
  }
  return `<span class="text-secondary small">Ảnh sản phẩm</span>`;
}

/* ---------- Trang chủ (index.html) ---------- */

function renderTrangChu() {
  const carouselInner = document.getElementById('carouselInner');
    if (!carouselInner) return; // không phải trang chủ

  
  // Banner 
  const banner = [
    ...DS_MAY_ANH.filter(c => c.sale).sort((a, b) => b.price - a.price).slice(0, 2),
    ...DS_MAY_ANH.filter(c => !c.sale && c.type.includes('Full-frame')).slice(0, 1)
  ];
  carouselInner.innerHTML = banner.map((c, i) => `
    <div class="carousel-item${i === 0 ? ' active' : ''}">
      <div class="row align-items-center g-0 p-4 p-md-5"  ">
        <div class="col-md-6">
          <div class="font-mono text-gold small text-uppercase mb-2">${c.sale ? 'Đang giảm giá' : c.type}</div>
          <h3 class="font-display display-6">${c.brand} ${c.name}</h3>
          <p class="text-secondary">${c.description}</p>
          <div class="mb-3">
            <span class="price-current fs-4">${dinhDangTien(c.price)}</span>
            ${c.sale ? `<span class="price-strike ms-2">${dinhDangTien(c.originalPrice)}</span>` : ''}
          </div>
          <a href="product-detail.html?id=${c.id}" class="btn btn-gold">Xem chi tiết</a>
        </div>
        <div class="col-md-6 text-center d-none d-md-block">
          <div class="bg-white  rounded-3 d-inline-flex align-items-center justify-content-center" style="width:330px;height:330px">
            ${khoiAnh(c, '')}
          </div>
        </div>
      </div>
    </div>`).join('');

  // Lưới "Đang giảm giá"
  veLuoiSanPham(saleGrid, DS_MAY_ANH.filter(c => c.sale));

  // Lưới "Mirrorless Full-frame" (tối đa 4)
  veLuoiSanPham(ffGrid, DS_MAY_ANH.filter(c => c.type.includes('Full-frame')).slice(0,4));
}

// Vẽ 1 lưới thẻ sản phẩm (dùng chung cho trang chủ + trang sản phẩm)
function veLuoiSanPham(container, list) {
  if (!container) return;
  if (!list.length) {
    container.innerHTML = `<div class="col-12 text-secondary text-center py-5">Không tìm thấy máy ảnh phù hợp.</div>`;
    return;
  }
  container.innerHTML = list.map(taoTheSanPham).join('');
}

// Sinh 1 thẻ sản phẩm dạng Bootstrap card (dùng cho trang chủ + trang sản phẩm)
function taoTheSanPham(c) {
  const badges = [
    `${c.resolutionMP} MP`,
    c.burstRate,
    c.weight
  ].map(b => `<span class="badge text-bg-light border font-mono">${b}</span>`).join('');

  return `
    <div class="hieu_ung col">
      <a href="product-detail.html?id=${c.id}" class=" text-decoration-none text-reset">
        <div class="card h-100 card-cam position-relative">
          ${c.sale ? '<span class="sale-badge">Sale</span>' : ''}
          <div class="card-body d-flex flex-column">
            <div class="align-self-center mb-2 d-flex align-items-center justify-content-center" style="height:220px">
              ${khoiAnh(c, 'mh-100')}
            </div>
            <div class="font-mono small text-secondary text-uppercase">${c.brand}</div>
            <div class="fw-semibold">${c.name}</div>
            <div class="text-secondary small mb-2">${c.type}</div>
            <div class="d-flex gap-1 flex-wrap mb-2">  ${badges}  </div>
            <div class="mt-auto">
              ${c.sale ? `<div class="price-strike">${dinhDangTien(c.originalPrice)}</div>` : ''}
              <div class="price-current">${dinhDangTien(c.price)}</div>
            </div>
          </div>
        </div>
      </a>
    </div>`;
}

/* ---------- Trang Sản phẩm (products.html) ---------- */

let loaiDangLoc = 'all';
let hangDangLoc = 'all';
let tuKhoaTimKiem = '';
let kieuSapXep = 'default';

function renderTrangSanPham() {
  const grid = document.getElementById('productGrid');
  if (!grid) return; // không phải trang sản phẩm

  xayBoLocSanPham();
  document.getElementById('searchInput').addEventListener('input', e => {
    tuKhoaTimKiem = e.target.value;
    veTrangSanPham();
  });
  document.getElementById('sortSelect').addEventListener('change', e => {
    kieuSapXep = e.target.value;
    veTrangSanPham();
  });

  veTrangSanPham();
}

function xayBoLocSanPham() {
  const types = ['all', ...new Set(DS_MAY_ANH.map(c => c.type.split(' ')[0]))];
  const brands = ['all', ...new Set(DS_MAY_ANH.map(c => c.brand))];
  const typeLabel = { all: 'Tất cả loại', Mirrorless: 'Mirrorless', DSLR: 'DSLR', Compact: 'Compact' };

  const typeWrap = document.getElementById('typeFilters');
  typeWrap.innerHTML = types.map(t =>
    `<button type="button" class="btn btn-sm ${t === 'all' ? 'btn-gold' : 'btn-outline-secondary'} rounded-pill" data-type="${t}">${typeLabel[t] || t}</button>`
  ).join('');

  const brandWrap = document.getElementById('brandFilters');
  brandWrap.innerHTML = brands.map(b =>
    `<button type="button" class="btn btn-sm ${b === 'all' ? 'btn-gold' : 'btn-outline-secondary'} rounded-pill" data-brand="${b}">${b === 'all' ? 'Tất cả hãng' : b}</button>`
  ).join('');

  typeWrap.addEventListener('click', e => {
    const btn = e.target.closest('button[data-type]');
    if (!btn) return;
    loaiDangLoc = btn.dataset.type;
    [...typeWrap.children].forEach(b => b.classList.toggle('btn-gold', b === btn) || b.classList.toggle('btn-outline-secondary', b !== btn));
    veTrangSanPham();
  });
  brandWrap.addEventListener('click', e => {
    const btn = e.target.closest('button[data-brand]');
    if (!btn) return;
    hangDangLoc = btn.dataset.brand;
    [...brandWrap.children].forEach(b => b.classList.toggle('btn-gold', b === btn) || b.classList.toggle('btn-outline-secondary', b !== btn));
    veTrangSanPham();
  });
}

function layDsDaLoc() {
  let list = DS_MAY_ANH.filter(c => {
    const typeOk = loaiDangLoc === 'all' || c.type.startsWith(loaiDangLoc);
    const brandOk = hangDangLoc === 'all' || c.brand === hangDangLoc;
    const searchOk = !tuKhoaTimKiem || (c.brand + ' ' + c.name).toLowerCase().includes(tuKhoaTimKiem.toLowerCase());
    return typeOk && brandOk && searchOk;
  });
  if (kieuSapXep === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (kieuSapXep === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (kieuSapXep === 'mp-desc') list.sort((a, b) => b.resolutionMP - a.resolutionMP);
  return list;
}

function veTrangSanPham() {
  const list = layDsDaLoc();
  document.getElementById('resultCount').textContent = `${list.length} kết quả`;
  veLuoiSanPham(document.getElementById('productGrid'), list);
}

/* ---------- Trang Chi tiết sản phẩm (product-detail.html) ---------- */

function renderChiTiet() {
  const detailContent = document.getElementById('detailContent');
  if (!detailContent) return; // không phải trang chi tiết

  const id = new URLSearchParams(window.location.search).get('id');
  const c = DS_MAY_ANH.find(x => x.id === id) || DS_MAY_ANH[0]; // mặc định máy đầu tiên nếu thiếu ?id=

  document.title = c.brand + ' ' + c.name + ' — TIÊU CỰ Camera Store';
  document.getElementById('crumbName').textContent = c.brand + ' ' + c.name;
  document.getElementById('detailImageWrap').innerHTML = khoiAnh(c, 'img-fluid');
  document.getElementById('detailBrand').textContent = c.brand + ' · Ra mắt ' + c.releaseYear;
  document.getElementById('detailTitle').textContent = c.name;
  document.getElementById('detailType').textContent = c.type;
  document.getElementById('detailPrice').textContent = dinhDangTien(c.price);
  const strike = document.getElementById('detailPriceStrike');
  if (c.sale) {
    strike.textContent = dinhDangTien(c.originalPrice);
    strike.style.display = '';
  } else {
    strike.style.display = 'none';
  }
  document.getElementById('detailDesc').textContent = c.description;
  // document.getElementById('detailBadges').innerHTML =
  //   c.highlights.map(h => `<span class="badge text-bg-light border">${h}</span>`).join('');
  document.getElementById('buyNowBtn').href = 'checkout.html?id=' + c.id;

  const specs = [
    ['Cảm biến', c.sensor],
    ['Độ phân giải', c.resolutionMP + ' MP'],
    ['Dải ISO', c.isoRange],
    ['Điểm lấy nét', c.afPoints],
    ['Quay video', c.videoMax],
    ['Chống rung', c.stabilization],
    ['Khung ngắm', c.viewfinder],
    ['Màn hình', c.screen],
    ['Tốc độ chụp liên tiếp', c.burstRate],
    ['Pin', c.battery],
    ['Trọng lượng', c.weight],
    ['Ngàm ống kính', c.mount],
    ['Khe thẻ nhớ', c.cardSlots]
  ];
  document.getElementById('specTableBody').innerHTML = specs.map(([label, val]) =>
    `<tr><th class="text-secondary fw-normal" style="width:45%">${label}</th><td>${val}</td></tr>`
  ).join('');
}

/* ---------- Trang Thanh toán (checkout.html) ---------- */

function renderThanhToan() {
  const checkoutContent = document.getElementById('checkoutContent');
  if (!checkoutContent) return; // không phải trang thanh toán

  const id = new URLSearchParams(window.location.search).get('id');
  const c = DS_MAY_ANH.find(x => x.id === id) || DS_MAY_ANH[0];

  document.getElementById('crumbName').textContent = c.brand + ' ' + c.name;
  document.getElementById('checkoutImageWrap').innerHTML = khoiAnh(c, 'img-fluid');
  document.getElementById('checkoutBrand').textContent = c.brand + ' · Đang thanh toán';
  document.getElementById('checkoutTitle').textContent = c.name;
  document.getElementById('checkoutType').textContent = c.type;
  document.getElementById('checkoutPrice').textContent = dinhDangTien(c.price);
  const strike = document.getElementById('checkoutPriceStrike');
  if (c.sale) {
    strike.textContent = dinhDangTien(c.originalPrice);
    strike.style.display = '';
  } else {
    strike.style.display = 'none';
  }

  const qtyInput = document.getElementById('qtyInput');
  const capNhatTomTat = () => {
    const qty = Math.max(1, Number(qtyInput.value) || 1);
    document.getElementById('sumUnitPrice').textContent = dinhDangTien(c.price);
    document.getElementById('sumQty').textContent = qty;
    document.getElementById('sumTotal').textContent = dinhDangTien(c.price * qty);
  };
  qtyInput.addEventListener('input', capNhatTomTat);
  capNhatTomTat();

  document.getElementById('checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    let box = document.getElementById('checkoutMsg');
    if (!box) {
      box = document.createElement('div');
      box.id = 'checkoutMsg';
      box.className = 'alert alert-success mt-3';
      this.appendChild(box);
    }
    box.textContent = `Cảm ơn bạn! Đơn hàng ${c.brand} ${c.name} đã được ghi nhận `;
  });
}

/* ---------- Khởi chạy khi trang tải xong ---------- */

document.addEventListener('DOMContentLoaded', () => {
  renderTrangChu();
  renderTrangSanPham();
  renderChiTiet();
  renderThanhToan();
});
