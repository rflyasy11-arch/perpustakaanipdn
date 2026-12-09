<?php
$host = "sqlXXX.infinityfree.com"; // Ganti dengan MySQL Host Name dari Control Panel
$user = "if0_xxxxxxxx";            // Ganti dengan MySQL User Name dari Control Panel
$pass = "PASSWORD_AKUN_HOSTING";   // Password akun hosting InfinityFree
$db   = "if0_xxxxxxxx_dbweb";      // Nama lengkap database yang baru dibuat

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}
?>