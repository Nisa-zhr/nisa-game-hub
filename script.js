// Ambil tombol PLAY
const playBtn = document.getElementById("playBtn");

// Ketika tombol PLAY diklik
playBtn.addEventListener("click", function () {

    // Tampilkan loading
    document.getElementById("loading").style.display = "flex";

    // Tunggu 2 detik
    setTimeout(function () {

        // Pindah ke Game Tebak Angka
        window.location.href = "../index.html";

    }, 2000);

});