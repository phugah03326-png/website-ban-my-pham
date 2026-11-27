/* ============ GIRL'S WORLD — script.js ============ */

const photos = [
    {
        id: 1, name: "Ngọc Anh", style: "Chân dung",
        image: "https://images.unsplash.com/photo-1524504382904-e990c41d3a63?w=800&q=85",
        desc: "Chân dung ánh sáng tự nhiên, dịu dàng"
    },
    {
        id: 2, name: "Minh Châu", style: "Thời trang",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&q=85",
        desc: "Phong cách thời trang hiện đại"
    },
    {
        id: 3, name: "Bảo Ngọc", style: "Hàn Quốc",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=85",
        desc: "Phong cách Hàn Quốc trong trẻo"
    },
    {
        id: 4, name: "Khánh Linh", style: "Đời thường",
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=85",
        desc: "Khoảnh khắc đời thường thư giãn"
    },
    {
        id: 5, name: "Thanh Hằng", style: "Nghệ thuật",
        image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=85",
        desc: "Ảnh nghệ thuật giàu cảm xúc"
    },
    {
        id: 6, name: "Mai Phương", style: "Chân dung",
        image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&q=85",
        desc: "Chân dung cận cảnh nét thanh tú"
    },
    {
        id: 7, name: "Hà My", style: "Thời trang",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=85",
        desc: "Thời trang đường phố sành điệu"
    },
    {
        id: 8, name: "Thu Trang", style: "Hàn Quốc",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=85",
        desc: "Vẻ đẹp Hàn Quốc nhẹ nhàng"
    },
    {
        id: 9, name: "Ngọc Anh", style: "Nghệ thuật",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=85",
        desc: "Nghệ thuật ánh sáng và nụ cười"
    },
    {
        id: 10, name: "Minh Châu", style: "Đời thường",
        image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=85",
        desc: "Đời thường tự nhiên, chân thật"
    },
    {
        id: 11, name: "Bảo Ngọc", style: "Thời trang",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=85",
        desc: "Thời trang của làng mẫu quốc tế"
    },
    {
        id: 12, name: "Khánh Linh", style: "Hàn Quốc",
        image: "https://images.unsplash.com/photo-1502323777036-f29e3972d82f?w=800&q=85",
        desc: "Kiểu chụp Hàn Quốc lãng mạn"
    }
];

let favorites = [];      // danh sách id ảnh yêu thích
let showFavOnly = false; // chế độ chỉ hiện ảnh yêu thích
let currentStyle = "all";
let keyword = "";
let lbIndex = 0;         // index ảnh đang mở trong lightbox
let visibleList = [];

const gallery = document.getElementById("gallery");
const emptyMsg = document.getElementById("empty-msg");
const favCount = document.getElementById("fav-count");
const toast = document.getElementById("toast");

/* ---------- Toast thông báo ---------- */
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- Lọc & tìm kiếm ---------- */
function getVisible() {
    return photos.filter(p => {
        const okStyle = currentStyle === "all" || p.style === currentStyle;
        const okName = p.name.toLowerCase().includes(keyword);
        const okFav = !showFavOnly || favorites.includes(p.id);
        return okStyle && okName && okFav;
    });
}

/* ---------- Hiển thị gallery ---------- */
function render() {
    visibleList = getVisible();
    gallery.innerHTML = "";

    emptyMsg.style.display = visibleList.length ? "none" : "block";
    if (!visibleList.length) {
        emptyMsg.textContent = showFavOnly
            ? "Bạn chưa thêm ảnh nào vào yêu thích 💗"
            : "Không tìm thấy ảnh nào 😢";
    }

    visibleList.forEach((p, i) => {
        const isFav = favorites.includes(p.id);
        const card = document.createElement("div");
        card.className = "card";
        card.style.animationDelay = (i * 0.06) + "s";
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name} - ${p.style}" loading="lazy">
            <button class="heart ${isFav ? "active" : ""}" title="Yêu thích">♥</button>
            <div class="card-overlay">
                <div class="card-name">${p.name}</div>
                <div class="card-style">${p.style}</div>
            </div>
        `;
        card.querySelector(".heart").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFav(p.id);
        });
        card.addEventListener("click", () => openLightbox(i));
        gallery.appendChild(card);
    });

    favCount.textContent = favorites.length;
    document.getElementById("fav-toggle").classList.toggle("on", showFavOnly);
}

function toggleFav(id) {
    const photo = photos.find(p => p.id === id);
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
        showToast(`Đã bỏ "${photo.name}" khỏi yêu thích 💔`);
    } else {
        favorites.push(id);
        showToast(`Đã thêm "${photo.name}" vào bộ sưu tập yêu thích ♥`);
    }
    render();
    syncLightboxFav();
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById("lightbox");

function openLightbox(index) {
    lbIndex = index;
    const p = visibleList[index];
    document.getElementById("lb-img").src = p.image.replace("w=800", "w=1400");
    document.getElementById("lb-img").alt = p.name;
    document.getElementById("lb-name").textContent = p.name;
    document.getElementById("lb-style").textContent = `${p.style} — ${p.desc}`;
    syncLightboxFav();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
}

function syncLightboxFav() {
    const p = visibleList[lbIndex];
    if (!p) return;
    const btn = document.getElementById("lb-fav");
    const isFav = favorites.includes(p.id);
    btn.classList.toggle("active", isFav);
    btn.textContent = isFav ? "♥ Đã yêu thích" : "♥ Thêm vào yêu thích";
}

function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
}

function moveLightbox(step) {
    if (!visibleList.length) return;
    lbIndex = (lbIndex + step + visibleList.length) % visibleList.length;
    openLightbox(lbIndex);
}

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => moveLightbox(-1));
document.getElementById("lb-next").addEventListener("click", () => moveLightbox(1));
document.getElementById("lb-fav").addEventListener("click", () => {
    if (visibleList[lbIndex]) toggleFav(visibleList[lbIndex].id);
});
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") moveLightbox(-1);
    if (e.key === "ArrowRight") moveLightbox(1);
});

/* ---------- Sự kiện tìm kiếm & lọc ---------- */
document.getElementById("search").addEventListener("input", function () {
    keyword = this.value.trim().toLowerCase();
    render();
});

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentStyle = btn.dataset.style;
        render();
        showToast(`Đang xem phong cách: ${btn.textContent}`);
    });
});

document.getElementById("fav-toggle").addEventListener("click", () => {
    showFavOnly = !showFavOnly;
    render();
    showToast(showFavOnly ? "Đang xem bộ sưu tập yêu thích ♥" : "Hiện tất cả ảnh 📷");
});

/* ---------- Khởi động ---------- */
render();

