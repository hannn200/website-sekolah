// Ambil tombol
const backToTopBtn = document.getElementById("backToTop");

// Saat user scroll 100px kebawah, tampilkan tombol
window.onscroll = function() {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

// Saat tombol diklik, kembali ke atas
backToTopBtn.onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

// Ambil tombol toggle (misal pakai id="themeToggle")
const themeToggle = document.getElementById("themeToggle");

// Jika sebelumnya sudah dark mode, aktifkan lagi
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// Saat tombol diklik
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Simpan status ke localStorage
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

