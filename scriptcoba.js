// 1. Toggle Menu Mobile
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("show");
}

// 2. Image Slider (Beranda)
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(n) {
    if (slides.length === 0) return;
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    slides.forEach(slide => slide.classList.remove("active"));
    slides[slideIndex].classList.add("active");
}

function changeSlide(n) {
    slideIndex += n;
    showSlide(slideIndex);
}

// Auto-slide setiap 5 detik
if (slides.length > 0) {
    setInterval(() => {
        slideIndex++;
        showSlide(slideIndex);
    }, 5000);
}

// 3. Pencarian Katalog Buku (Katalog)
function searchBooks() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".book-card");

    cards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();
        const author = card.querySelector(".author").innerText.toLowerCase();
        if (title.includes(input) || author.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// 4. Sistem Sirkulasi Interaktif (Sirkulasi)
const sirkulasiForm = document.getElementById("sirkulasiForm");
const tabelSirkulasi = document.getElementById("tabelSirkulasi");

let dataPeminjaman = JSON.parse(localStorage.getItem("ipdn_sirkulasi")) || [
    {
        npp: "33.0412",
        nama: "Praja Pratama Aditya",
        buku: "Ilmu Pemerintahan (Prof. Drs. H.A.W. Widjaja)",
        tglPinjam: "2026-12-01",
        status: "Dipinjam"
    }
];

function renderSirkulasi() {
    if (!tabelSirkulasi) return;
    tabelSirkulasi.innerHTML = "";

    dataPeminjaman.forEach((item, index) => {
        const row = `
            <tr>
                <td>${item.npp}</td>
                <td>${item.nama}</td>
                <td>${item.buku}</td>
                <td>${item.tglPinjam}</td>
                <td><strong>${item.status}</strong></td>
                <td>
                    ${item.status === "Dipinjam" 
                        ? `<button class="btn-return" onclick="kembalikanBuku(${index})">Kembalikan</button>` 
                        : `<span style="color:green;">✔ Selesai</span>`}
                </td>
            </tr>
        `;
        tabelSirkulasi.innerHTML += row;
    });
}

if (sirkulasiForm) {
    sirkulasiForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const npp = document.getElementById("npp").value;
        const nama = document.getElementById("nama").value;
        const buku = document.getElementById("buku").value;
        const tglPinjam = document.getElementById("tglPinjam").value;

        dataPeminjaman.push({
            npp,
            nama,
            buku,
            tglPinjam,
            status: "Dipinjam"
        });

        localStorage.setItem("ipdn_sirkulasi", JSON.stringify(dataPeminjaman));
        renderSirkulasi();
        sirkulasiForm.reset();
        alert("Data peminjaman berhasil dicatat!");
    });

    renderSirkulasi();
}

function kembalikanBuku(index) {
    dataPeminjaman[index].status = "Dikembalikan";
    localStorage.setItem("ipdn_sirkulasi", JSON.stringify(dataPeminjaman));
    renderSirkulasi();
}