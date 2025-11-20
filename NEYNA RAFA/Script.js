// Memastikan semua elemen HTML (tombol, layar) sudah dimuat (DOMContentLoaded) sebelum kode JavaScript mulai berjalan.
document.addEventListener('DOMContentLoaded', function() {
    
    // Mendefinisikan variabel konstanta untuk menyimpan elemen-elemen penting dari HTML yang akan dimanipulasi (Layar, Gambar Status, dan semua Tombol).
    const display = document.getElementById('display');
    const statusImage = document.getElementById('statusImage');
    const buttons = document.querySelectorAll('.btn-calc');

    // Mendefinisikan URL gambar untuk tiga status: Normal, Sukses Perhitungan, dan Error Perhitungan.
    const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
    const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
    const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

    /**
      Fungsi untuk Mengganti Lampu Status: Mengubah atribut src dan alt pada elemen statusImage berdasarkan status ('success', 'error', 'normal') dari hasil perhitungan.
     */
    function changeImage(state) {
        if (state === 'success') {
            statusImage.src = imgSuccess;
            statusImage.alt = "Perhitungan Sukses";
        } else if (state === 'error') {
            statusImage.src = imgError;
            statusImage.alt = "Error Perhitungan";
        } else {
            // Jika status tidak sukses atau error, kembalikan gambar ke status "Kalkulator" (Normal).
            statusImage.src = imgNormal;
            statusImage.alt = "Status Kalkulator";
        }
    }

    /**
      Fungsi untuk Membersihkan Layar (Tombol C): Menghapus semua teks di layar tampilan dan mereset gambar status menjadi normal.
     */
    function clearDisplay() {
        display.value = '';
        changeImage('normal'); // Memanggil function untuk merubah gambar
    }

    /**
      Fungsi untuk Hapus Karakter Terakhir (Tombol DEL): Menggunakan metode slice(0, -1) untuk memotong satu karakter dari akhir string di layar.
     */
    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    /**
      Fungsi untuk Menambahkan Angka/Operator: Menambahkan nilai tombol yang diklik ke string yang sudah ada di layar tampilan.
     */
    function appendToDisplay(value) {
        display.value += value;
    }

    /**
      Fungsi Inti untuk Menghitung Hasil (Tombol =): Menjalankan proses perhitungan utama dari string yang ada di layar menggunakan Try-Catch.
     */
    function calculateResult() {
        // Pengecekan error: Jika layar kosong saat tombol '=' ditekan.
        if (display.value === '') {
            changeImage('error');
            display.value = 'Kosong!';
            // Setelah menampilkan pesan 'Kosong!', panggil fungsi clearDisplay setelah 1.5 detik.
            setTimeout(clearDisplay, 1500);
            return;
        }

        try {
            // Melakukan perhitungan: Menggunakan fungsi bawaan JavaScript eval() untuk mengeksekusi string matematika dari input.
            let result = eval(display.value
                // Mengganti simbol %: Sebelum dihitung oleh eval, semua simbol '%' diubah menjadi '/100' agar perhitungan persen berjalan benar.
                .replace(/%/g, '/100') 
            ); 
            
            // Menampilkan Hasil dan Status Sukses: Memastikan hasilnya adalah angka yang valid (isFinite).
            if (isFinite(result)) {
                display.value = result;
                changeImage('success'); // Mengubah status gambar menjadi 'Sukses!'
            } else {
                throw new Error("Hasil tidak valid");
            }

        } catch (error) {
            console.error("Error kalkulasi:", error);
            display.value = 'Error';
            changeImage('error'); // Mengubah status gambar menjadi 'Error!'
            setTimeout(clearDisplay, 1500);
        }
    }


    // Mendengarkan Klik Tombol: Melakukan loop pada setiap tombol dan menambahkan event listener 'click' untuk bereaksi saat tombol ditekan.
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            // Logika Penanganan Klik Tombol: Menggunakan switch untuk menentukan tindakan yang harus dilakukan berdasarkan nilai tombol yang diklik.
            switch(value) {
                case 'C':
                    // Jika tombolnya 'C', panggil fungsi clearDisplay() (bersihkan layar).
                    clearDisplay();
                    break;
                case 'DEL':
                    // Jika tombolnya 'DEL', panggil fungsi deleteLastChar() (hapus karakter terakhir).
                    deleteLastChar();
                    break;
                case '=':
                    // Jika tombolnya '=', panggil fungsi calculateResult() (hitung hasilnya).
                    calculateResult();
                    break;
                default:
                    // Tindakan Default (Angka & Operator): Jika status sebelumnya Sukses/Error, layar dibersihkan dulu sebelum menambahkan nilai baru.
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(value);
                    break;
            }
        });
    });

    // Mendengarkan Input Keyboard: Bagian ini membuat kalkulator bisa dioperasikan menggunakan tombol-tombol pada keyboard (angka, operator, Enter, Backspace, Escape/C).
    document.addEventListener('keydown', (e) => {
        const key = e.key;

        if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                clearDisplay();
            }
            appendToDisplay(key);
            e.preventDefault();
        } else if (key === 'Enter' || key === '=') {
            calculateResult();
            e.preventDefault();
        } else if (key === 'Backspace') {
            deleteLastChar();
            e.preventDefault();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            clearDisplay();
            e.preventDefault();
        }
    });

});