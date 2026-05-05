// DATA CHAT
var chat = {
    "Kang Galon Komplek": [
        { t: "Om mau pesen galon?", s: 0, j: "14:28" },
        { t: "Iya dong kirim 2 ya", s: 1, j: "14:29" },
        { t: "galonnyo om 🤏🤏", s: 0, j: "14:30" }
    ],
    "Kang Wifi Indigo": [
        { t: "Bang wifi mati dari tadi", s: 1, j: "12:10" },
        { t: "Wifi Gangguan om lagi diperbaiki", s: 0, j: "12:13" }
    ]
};

// ELEMENT
var headerKanan = document.querySelector(".kanan-utama");
var area = document.querySelector(".isi-chat-utama");
var input = document.querySelector(".input-bawah input");
var btnKirim = document.querySelector(".pesan-kanan img");

var aktif = null;

// TOMBOL KEMBALI (MOBILE)
var btnKembali = document.createElement("button");
btnKembali.className = "btn-kembali";
btnKembali.innerHTML = "&#8592;";
headerKanan.insertBefore(btnKembali, headerKanan.firstChild);

btnKembali.onclick = function () {
    document.querySelector(".utama-kanan").classList.remove("aktif");
};

area.classList.add("empty");

// 🎨 WARNA RANDOM
function randomColor() {
    var warna = ["#dcf8c6", "#c6f8f1", "#f8e1c6", "#e1c6f8", "#c6d4f8"];
    return warna[Math.floor(Math.random() * warna.length)];
}

// 💬 BUAT BUBBLE
function buatBubble(m) {
    var kelas = m.s ? "bbl-kanan" : "bbl-kiri";
    var centang = m.s ? " ✔✔" : "";
    var warna = m.s ? randomColor() : "#fff";

    return `
        <div class="bbl ${kelas}" style="background:${warna}">
            ${m.t}
            <div class="bbl-jam">${m.j}${centang}</div>
        </div>
    `;
}

// 📂 BUKA CHAT
function bukaChat(el) {
    aktif = el.querySelector("h3").textContent;

    document.querySelector(".online h3").textContent = aktif;
    document.querySelector(".img-img img").src =
        el.querySelector(".chat-img img").src;

    var pesan = chat[aktif] || [];
    var html = "";

    pesan.forEach(p => html += buatBubble(p));

    area.innerHTML = html;
    area.classList.remove("empty");
    area.scrollTop = area.scrollHeight;

    document.querySelector(".utama-kanan").classList.add("aktif");
}

// 🤖 AUTO REPLY
var balasanRandom = [
    "Siap bang 👍",
    "Otw ya 🚀",
    "Bentar lagi 😄",
    "Waduh menarik 🤔",
    "Gaskeun 🔥",
    "Siap laksanakan 🫡",
    "Haha 😂",
    "Oke deal 👌"
];

function autoReply() {
    if (!aktif) return;

    var teks = balasanRandom[Math.floor(Math.random() * balasanRandom.length)];

    var jam = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
    });

    setTimeout(() => {
        chat[aktif].push({ t: teks, s: 0, j: jam });

        area.insertAdjacentHTML(
            "beforeend",
            buatBubble({ t: teks, s: 0, j: jam })
        );

        area.scrollTop = area.scrollHeight;
    }, 800 + Math.random() * 1500);
}

// 📤 KIRIM PESAN
function kirim() {
    var t = input.value.trim();
    if (!t || !aktif) return;

    var j = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
    });

    if (!chat[aktif]) chat[aktif] = [];

    chat[aktif].push({ t: t, s: 1, j: j });

    area.insertAdjacentHTML(
        "beforeend",
        buatBubble({ t: t, s: 1, j: j })
    );

    area.scrollTop = area.scrollHeight;
    input.value = "";

    autoReply(); // 🔥 auto balas
}

// EVENT LISTENER CHAT LIST
var kotakChats = document.querySelectorAll(".kotak-chat, .kotak-chat1");
kotakChats.forEach(el => {
    el.onclick = function () {
        bukaChat(this);
    };
});

// ENTER = KIRIM
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") kirim();
});

// KLIK ICON KIRIM
btnKirim.onclick = kirim;