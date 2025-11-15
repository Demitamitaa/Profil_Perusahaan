//menu
var tombolMenu = $(".tombol-menu");
var menu = $("nav .menu ul");

function klikMenu() {
  tombolMenu.click(function () {
    menu.toggle();
  });
  menu.click(function () {
    menu.toggle();
  });
}

$(document).ready(function () {
  var width = $(window).width();
  if (width < 990) {
    klikMenu();
  }
});

//check lebar
$(window).resize(function () {
  var width = $(window).width();
  if (width > 989) {
    menu.css("display", "block");
    //display:block
  } else {
    menu.css("display", "none");
  }
  klikMenu();
});

//efek scroll
$(document).ready(function () {
  var scroll_pos = 0;
  $(document).scroll(function () {
    scroll_pos = $(this).scrollTop();
    if (scroll_pos > 0) {
      $("nav").addClass("putih");
      $("nav img.hitam").show();
      $("nav img.putih").hide();
    } else {
      $("nav").removeClass("putih");
      $("nav img.hitam").hide();
      $("nav img.putih").show();
    }
  });
});

// menu
var tombolMenu = $(".tombol-menu");
var menu = $("nav .menu ul");

function klikMenu() {
  tombolMenu.off("click"); // Hapus event click sebelumnya untuk menghindari duplikasi
  menu.off("click"); // Hapus event click sebelumnya untuk menghindari duplikasi

  tombolMenu.click(function () {
    menu.toggle();
  });
  menu.click(function () {
    // Menu harus ditutup setelah mengklik item navigasi, kecuali tombol-tombol aksi
    if (!$(this).hasClass("tombol-aksi")) {
      menu.toggle();
    }
  });
}

$(document).ready(function () {
  var width = $(window).width();
  if (width < 990) {
    klikMenu();
  }

  // Panggil fungsi cek status login saat dokumen siap
  checkLoginStatus();
});

// check lebar
$(window).resize(function () {
  var width = $(window).width();
  if (width > 989) {
    menu.css("display", "block");
    // display:block
  } else {
    menu.css("display", "none");
  }

  // Panggil kembali klikMenu saat resize untuk memastikan event terpasang di mobile
  if (width < 990) {
    klikMenu();
  }
});

// efek scroll
$(document).ready(function () {
  var scroll_pos = 0;
  $(document).scroll(function () {
    scroll_pos = $(this).scrollTop();
    if (scroll_pos > 0) {
      $("nav").addClass("putih");
      $("nav img.hitam").show();
      $("nav img.putih").hide();
      // Pastikan warna teks navigasi juga diatur (jika belum ada di CSS Anda)
      $("nav ul li a").not(".tombol-aksi").css("color", "#333");
    } else {
      $("nav").removeClass("putih");
      $("nav img.hitam").hide();
      $("nav img.putih").show();
      // Kembalikan warna teks navigasi menjadi putih
      $("nav ul li a").not(".tombol-aksi").css("color", "#fff");
    }
  });
});

// ====================================================================
// KODE YANG HARUS DITAMBAHKAN UNTUK LOGIN/LOGOUT
// ====================================================================

// Fungsi untuk memeriksa status login dan menampilkan tombol yang sesuai
function checkLoginStatus() {
  if (localStorage.getItem("isLoggedIn") === "true") {
    // Pengguna sudah login, tampilkan Logout
    $("#login-item").hide();
    $("#logout-item").css("display", "block");
  } else {
    // Pengguna belum login, tampilkan Login
    $("#login-item").css("display", "block");
    $("#logout-item").hide();
  }
}

/// Fungsionalitas untuk Tombol LOGOUT
$(document).on("click", "#logout-item a", function (e) {
  e.preventDefault();

  // 1. Hapus status login dari browser
  localStorage.removeItem("isLoggedIn");

  // 2. Alihkan ke halaman tampilan sukses Logout (logout_success.html)
  window.location.href = "logout_success.html";
});
