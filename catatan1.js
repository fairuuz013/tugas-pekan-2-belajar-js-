// let mobil = ['Avanza','Merah',150000000,['nos','sayap',"center",['Avanza b1',"avanza  b2","Avanza b3"]]]
// let data = "Ini Data";
// let data2 = ["Simple Array1", "Simple Array2", "Simple Array3"];
// console.log(data2[1]); // Siple Array2

// let data3 = ["Simple Array1", "Simple Array2", ["Simple Array3", "Simple Array4"]];
// console.log(data3[2][1]); // Simple Array4

// let data4 = ["Simple Array1", "Simple Array2", ["Simple Array3", ["Simple Array4", "Simple Array5"]]];
// console.log(data4[2][1][0]); // Simple Array4

// // let mobil = ['Avanza', 'Merah', 150000000, ['nos', 'sayap', "center", ['Avanza b1', "avanza  b2", "Avanza b3"]]];
// console.log(mobil[3][3][1]);

// console.table(mobil);

// // console.log(Array.isArray(mobil));

// function renderArray3(arr) {
//     let hasil2 = [];
//     if (Array.isArray(arr)) {
//         // for (start = 0; start < arr.length; start++) {
//         //     if (Array.isArray(arr[start])) {
//         //         for (start2 = 0; start2 < arr[start].length; start2++) {
//         //             if (Array.isArray(arr[start][start2])) {
//         //                 for (start3 = 0; start3 < arr[start][start2].length; start3++) {
//         //                     hasil2.push(arr[start][start2][start3]);
//         //                 }
//         //             } else {
//         //                 hasil2.push(arr[start][start2]);
//         //             }
//         //         }
//         //     } else {
//         //         hasil2.push(arr[start]);
//         //     }
//         // }
//     } else {
//         return "Ini Bukan Array";
//     }
//     return hasil2;
// }

// renderArray3(mobil);
// console.table(renderArray3(mobil));



// const products = ["Laptop", "Mouse", "Keyboard","Laptop", "Mouse", "Keyboard","Laptop", "Mouse", "Keyboard","Laptop", "Mouse", "Keyboard",];
// console.table(products); 
// console.log(1. ${products[0]}); 
// console.log(Panjang data dalam array adalah : ${products.length});
// for(i=0;i<products.length;i++){
//     console.log(${i+1}. ${products[i]});
// }





// RRAY ITU APA?
// Bayangkan array seperti KOTAK SEJATI yang punya banyak SENDI (kotak kecil-kecil).

// CIRI-CIRI ARRAY:

//     Satu kotak besar yang berisi banyak kotak kecil

//     Setiap kotak kecil punya nomor urutan (dimulai dari 0)

//     Bisa diisi apa saja - angka, kata-kata, bahkan array lain

// CARA MEMBUAT ARRAY:
// javascript

// // Kotak kosong
// let kotakKosong = [];

// // Kotak berisi buah-buahan
// let kotakBuah = ["apel", "jeruk", "mangga", "pisang"];

// CONTOH KOTAK BUAH:
// No. Urut	0	1	2	3
// Isi	"apel"	"jeruk"	"mangga"	"pisang"

// CARA PAKAI ARRAY:

//     Ambil isi dari kotak tertentu:

// javascript

// console.log(kotakBuah[0]); // Output: "apel" (kotak pertama)
// console.log(kotakBuah[2]); // Output: "mangga" (kotak ketiga)

//     Ganti isi kotak:

// javascript

// kotakBuah[1] = "anggur"; // Ganti jeruk jadi anggur

//     Tambah buah baru:

// javascript

// kotakBuah.push("semangka"); // Tambah di belakang
// kotakBuah.unshift("kiwi");  // Tambah di depan

//     Hapus buah:

// javascript

// kotakBuah.pop();    // Hapus buah terakhir
// kotakBuah.shift();  // Hapus buah pertama

//     Lihat berapa banyak buah:

// javascript

// console.log(kotakBuah.length); // Lihat jumlah buah

// CONTOH LAIN ARRAY:
// javascript

// // Array angka
// let nilaiUjian = [80, 90, 75, 85, 95];

// // Array campuran
// let campuran = ["teks", 123, true, null];

// KEUNTUNGAN PAKAI ARRAY:

//     Rapi - semua data tersusun rapi

//     Mudah dicari - tinggal sebut nomor urutnya

//     Bisa diubah-ubah - tambah, kurang, ganti mudah

//     Bisa diulang - bisa lihat semua isi sekaligus

// CONTOH PENGGUNAAN:
// Untuk soal Bu Sari tadi, kita bisa pakai array untuk:

//     Menyimpan jumlah penjualan setiap hari

//     Menyimpan nama menu yang dijual

//     Menyimpan harga barang