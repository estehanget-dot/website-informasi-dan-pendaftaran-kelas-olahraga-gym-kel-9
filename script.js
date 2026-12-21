
// GYMZONE - Main JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // PROSES REGISTRASI
    const registerForm = document.querySelector("#registrationForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const nama = document.querySelector("#nama").value.trim();
            const email = document.querySelector("#email").value.trim().toLowerCase();
            const nomor = document.querySelector("#nomor").value.trim();
            const password = document.querySelector("#password").value;

            let users = JSON.parse(localStorage.getItem("gymzoneUsers")) || [];

            const emailTerdaftar = users.find(user => user.email === email);

            if (emailTerdaftar) {
                alert("Email sudah terdaftar. Silakan login.");
                return;
            }

            const userBaru = {
                nama: nama,
                email: email,
                nomor: nomor,
                password: password
            };

            users.push(userBaru);

            localStorage.setItem("gymzoneUsers", JSON.stringify(users));

            alert("Registrasi berhasil! Silakan login.");

            window.location.href = "login.html";
        });
    }

    // PROSES LOGIN
    const loginForm = document.querySelector("#loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const email = document.querySelector("#email").value.trim().toLowerCase();
            const password = document.querySelector("#password").value;

            const users = JSON.parse(localStorage.getItem("gymzoneUsers")) || [];

            const user = users.find(function(data) {
                return data.email === email && data.password === password;
            });

            if (user) {
                localStorage.setItem("gymzoneCurrentUser", JSON.stringify({
                    nama: user.nama,
                    email: user.email
                }));

                alert("Login berhasil! Selamat datang di GYMZONE.");

                window.location.href = "kelas.html";
            } else {
                alert("Email atau password salah. Silakan coba lagi.");
            }
        });
    }

    // TOMBOL KEMBALI
    const backButton = document.querySelector(".back-button");

    if (backButton) {
        backButton.addEventListener("click", function() {
            window.history.back();
        });
    }

});
