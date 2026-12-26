// ===================================
// KALKULATOR TURUNAN
// ===================================

const jenis = document.getElementById("jenis");
const basisArea = document.getElementById("basisArea");
const bentuk = document.getElementById("bentuk");
const koefisien = document.getElementById("koefisien");

// Mengatur tampilan input
function aturTampilan() {

    if (jenis.value === "a" || jenis.value === "ag") {
        basisArea.style.display = "block";
    } else {
        basisArea.style.display = "none";
    }

    if (
        jenis.value === "eg" ||
        jenis.value === "ag"
    ) {
        bentuk.disabled = false;
        bentuk.parentElement.style.opacity = "1";
    } else {
        bentuk.disabled = true;
        bentuk.parentElement.style.opacity = "0.5";
    }

    koefisien.style.display =
        bentuk.value === "polinom" ? "block" : "none";
}

jenis.addEventListener("change", aturTampilan);
bentuk.addEventListener("change", aturTampilan);

aturTampilan();


// Membuat angka lebih rapi
function formatAngka(angka) {

    if (Math.abs(angka) < 0.000000001) {
        return "0";
    }

    return Number(angka.toPrecision(6)).toString();
}


// Membuat bentuk polinom
function buatPolinom(A, B, C) {

    let hasil = [];

    if (A !== 0) {
        hasil.push(
            (A === 1 ? "" : A === -1 ? "-" : formatAngka(A))
            + "x²"
        );
    }

    if (B !== 0) {
        hasil.push(
            (B === 1 ? "" : B === -1 ? "-" : formatAngka(B))
            + "x"
        );
    }

    if (C !== 0) {
        hasil.push(formatAngka(C));
    }

    return hasil.length ? hasil.join(" + ").replace(/\+ -/g, "- ") : "0";
}


// ===================================
// FUNGSI MENGHITUNG TURUNAN
// ===================================

function hitungTurunan() {

    const tipe = jenis.value;
    const bentukFungsi = bentuk.value;

    const basis = Number(
        document.getElementById("basis").value
    );

    const A = Number(
        document.getElementById("A").value
    );

    const B = Number(
        document.getElementById("B").value
    );

    const C = Number(
        document.getElementById("C").value
    );

    const hasil = document.getElementById("hasil");

    hasil.className = "result";

    // Validasi basis
    if (
        (tipe === "a" || tipe === "ag") &&
        (!Number.isFinite(basis) || basis <= 0)
    ) {
        hasil.classList.add("error");

        hasil.innerHTML =
            "<strong>Input tidak valid!</strong><br>" +
            "Basis a harus lebih besar dari 0.";

        return;
    }

    // Validasi koefisien
    if (
        ![A, B, C].every(Number.isFinite)
    ) {
        hasil.classList.add("error");
        hasil.textContent = "Masukkan angka yang valid.";
        return;
    }

    // Menentukan fungsi
    let g, gp, gpp;

    if (bentukFungsi === "polinom") {

        g = buatPolinom(A, B, C);

        gp = buatPolinom(0, 2 * A, B);

        gpp = formatAngka(2 * A);

    } else {

        g = "√x";
        gp = "1/(2√x)";
        gpp = "-1/(4x^(3/2))";
    }

    // Menentukan jenis eksponen
    const eksponen = tipe === "e" || tipe === "a"
        ? "x"
        : "(" + g + ")";

    const basisTeks = tipe === "a" || tipe === "ag"
        ? formatAngka(basis)
        : "e";

    const lnA = Math.log(basis);

    const fungsi = basisTeks + "^" + eksponen;

    let turunanPertama = "";
    let turunanKedua = "";

    // Fungsi e^x
    if (tipe === "e") {

        turunanPertama = "eˣ";

        turunanKedua = "eˣ";
    }

    // Fungsi a^x
    else if (tipe === "a") {

        turunanPertama =
            fungsi + " · ln(" + formatAngka(basis) + ")";

        turunanKedua =
            fungsi + " · (ln(" +
            formatAngka(basis) + "))²";
    }

    // Fungsi e^g(x)
    else if (tipe === "eg") {

        turunanPertama =
            fungsi + " · " + gp;

        if (bentukFungsi === "polinom") {

            turunanKedua =
                fungsi + " · ((" + gp + ")² + " + gpp + ")";

        } else {

            turunanKedua =
                "e^(√x) · (1/(4x) - 1/(4x^(3/2)))";
        }
    }

    // Fungsi a^g(x)
    else if (tipe === "ag") {

        turunanPertama =
            fungsi + " · ln(" +
            formatAngka(basis) + ") · " + gp;

        if (bentukFungsi === "polinom") {

            turunanKedua =
                fungsi + " · [(" +
                formatAngka(lnA) + ")² · (" +
                gp + ")² + " +
                formatAngka(lnA) + " · " +
                gpp + "]";

        } else {

            turunanKedua =
                fungsi + " · [(" +
                formatAngka(lnA) + ")²/(4x) - " +
                formatAngka(lnA) + "/(4x^(3/2))]";
        }
    }

    // Menampilkan hasil
    let langkah = "";

    if (tipe === "eg" || tipe === "ag") {

        langkah = `
            <p><strong>Langkah 1:</strong> Tentukan g(x).</p>
            <p>g(x) = ${g}</p>

            <p><strong>Langkah 2:</strong> Turunkan g(x).</p>
            <p>g'(x) = ${gp}</p>

            <p><strong>Langkah 3:</strong> Gunakan aturan rantai.</p>
        `;

    } else {

        langkah = `
            <p><strong>Langkah:</strong> Gunakan aturan turunan eksponen dasar.</p>
        `;
    }

    hasil.innerHTML = `
        <h3>Hasil Perhitungan</h3>

        <p><strong>Fungsi:</strong></p>
        <p>f(x) = ${fungsi}</p>

        ${langkah}

        <hr>

        <p><strong>Turunan Pertama:</strong></p>
        <div class="formula">
            f'(x) = ${turunanPertama}
        </div>

        <p><strong>Turunan Kedua:</strong></p>
        <div class="formula">
            f''(x) = ${turunanKedua}
        </div>

        ${
            tipe === "a" || tipe === "ag"
            ? "<p>Faktor ln(a) sudah dimasukkan dalam hasil turunan.</p>"
            : ""
        }

        ${
            bentukFungsi === "akar" &&
            (tipe === "eg" || tipe === "ag")
            ? "<p><strong>Catatan domain:</strong> x harus lebih besar dari 0.</p>"
            : ""
        }
    `;
}


// ===================================
// LATIHAN SOAL
// ===================================

function periksaJawaban() {

    const pilihan = document.querySelector(
        'input[name="jawaban"]:checked'
    );

    const feedback = document.getElementById("feedback");

    feedback.className = "result";

    if (!pilihan) {

        feedback.classList.add("error");

        feedback.innerHTML =
            "Silakan pilih jawaban terlebih dahulu.";

        return;
    }

    if (pilihan.value === "B") {

        feedback.classList.add("success");

        feedback.innerHTML = `
            <strong>Jawaban benar!</strong>
            <p>g(x) = 2x² - x</p>
            <p>g'(x) = 4x - 1</p>
            <p>Kamu sudah memahami aturan turunan pangkat.</p>
        `;

    } else {

        feedback.classList.add("error");

        feedback.innerHTML = `
            <strong>Jawaban belum tepat.</strong>
            <p>Ingat kembali aturan pangkat.</p>
            <p>Turunan 2x² adalah 4x, sedangkan turunan -x adalah -1.</p>
        `;
    }
}
// ===================================
// NAVIGASI HALAMAN
// ===================================

function bukaHalaman(namaHalaman, tombol) {

    // Sembunyikan semua halaman
    const halaman = document.querySelectorAll(".halaman");

    halaman.forEach(function(item) {
        item.classList.remove("aktif");
    });

    // Tampilkan halaman yang dipilih
    document.getElementById(namaHalaman)
        .classList.add("aktif");

    // Hapus status aktif dari semua menu
    const menu = document.querySelectorAll(".menu");

    menu.forEach(function(item) {
        item.classList.remove("active");
    });

    // Aktifkan menu yang diklik
    tombol.classList.add("active");

    // Kembali ke atas halaman
    window.scrollTo(0, 0);
}