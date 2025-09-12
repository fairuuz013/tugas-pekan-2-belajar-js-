// soal 1 
let perpustakaan = {

}
// console.log(perpustakaan)


//soal 2
let daftarPengunjung = [0]
// console.log(daftarPengunjung)

// soal 3 
// apa perbedaan dari objrct dan array adalah 
// -object adalah kumpulan pasangan key:value di pakai kalo punya nama (indenifier). apa itu itu indentifier adalah,
//Identifier (Pengenal) adalah nama yang ditentukan oleh pengguna untuk mengidentifikasi dan membedakan berbagai elemen dalam program komputer, seperti variabel, fungsi, kelas, modul, atau objek lainnya. Identifier berperan sebagai nama yang memungkinkan program dan programmer untuk merujuk dan bekerja dengan elemen-elemen tersebut. 

// - Array adalah, Array = daftar/urutan elemen yang pakai index (0,1,2,...). Dipakai kalau data adalah list sejenis.

//soal 4 — Istilah Object & Array

// Bagian dari Object → Property
// 👉 Property = pasangan key (nama) dan value (isi).
// Analogi: Laci berlabel → label = key, isi laci = value.

// Bagian dari Array → Element
// 👉 Element = isi dari array yang punya nomor urut (index).
// Analogi: Rak buku → slot ke-0 ada buku A, slot ke-1 ada buku B.

// Nama identifier dalam Object → Key
// 👉 Key = nama identitas di object.
// Analogi: Judul kolom di tabel (Nama, Alamat, Umur).

// Isi dari identifier → Value
// 👉 Value = data yang ngisi key tadi.
// Analogi: Angka/teks yang ngisi sel di tabel.

// 🎯 Ringkasan Super Singkat

// Object → punya Property (Key + Value).

// Array → punya Element (diurut pakai index).

// Key = Nama label.

// Value = Isi dari label itu.



// // 5 
// perpustakaan.nama = 'Perpustakaan Kota'
perpustakaan.alamat = 'JL. Pedidikan No. 123'
perpustakaan.tahunBerdiri = 1995
console.log(perpustakaan)

// soal 6
// daftarPengunjung.push('Fufufafa ')
// daftarPengunjung.push('Mullyouknow ')
// daftarPengunjung.push('Prawowo')
// console.log(daftarPengunjung)

// soal 7 
// perpustakaan.nama = 'Perpustakaan Digital Kota '
// console.log(perpustakaan)

// soal 8
// daftarPengunjung[0] = 'Ahmad Budi'
// console.log(daftarPengunjung)


// // soal 9
// perpustakaan.jumlahBuku = 5000
// console.log(perpustakaan)


// soal 10
// daftarPengunjung.push('Sari Dewi')
// console.log(daftarPengunjung)


//soal 11
// let kategoriBuku = [
//     ['Fiksi ', 'Non-fiksi '],
//     ['Sains ', 'Sejarah ', 'Biografi ']
// ]
// console.log(kategoriBuku[0][1])
// console.log(kategoriBuku[1][1])

// soal 12
// perpustakaan.fasilitasPerpustakaan = {
//     ruangBaca: { kepasitas: 100, lantai: 1},
//     ruangKomputer: { kepasitas: 30, lantai: 1} 
// }

// console.log(perpustakaan.fasilitasPerpustakaan.ruangBaca.kepasitas)
// console.log(perpustakaan.fasilitasPerpustakaan.ruangKomputer.kepasitas)

// soal 13
// delete perpustakaan.tahunBerdiri
// console.log(perpustakaan)

//14 
// let GOAT = {
//     biasa: 'Messi',
//     lumayan: 'Sie lewis hamilton',
//     terbaik: 'jordar',
//     goatTerbaik: 'Cristiano-Ronaldo'

// }
// console.log(GOAT)


// looping 
//15
console.log("=== Properti Perpustakaan ===");
for (let key in perpustakaan) {
  console.log(`${key}: ${perpustakaan[key]}`);
}

// 16
console.log("=== Fasilitas Perpustakaan ===");
for (let fasilitas in perpustakaan.fasilitasPerpustakaan) {
  console.log(`${fasilitas}:`, perpustakaan.fasilitasPerpustakaan[fasilitas]);
}

//17  
let cabangPerpustakaan = { ...perpustakaan };
cabangPerpustakaan.nama = "Perpustakaan Digital Cabang Selatan";
console.log("=== Cabang Perpustakaan ===");
console.log(cabangPerpustakaan);


//
let sistemPerpustakaan = {
  daftarBuku: [],

  tambahBuku: function(judul, pengarang) {
    this.daftarBuku.push({ judul, pengarang });
    console.log(`Buku "${judul}" berhasil ditambahkan!`);
  },

  cariBuku: function(judul) {
    let hasil = this.daftarBuku.find(buku => buku.judul === judul);
    return hasil ? hasil : "Buku tidak ditemukan";
  },

  hitungTotalBuku: function() {
    return this.daftarBuku.length;
  },

  tampilkanInfo: function() {
    console.log("=== Info Perpustakaan ===");
    console.log("Nama:", perpustakaan.nama);
    console.log("Alamat:", perpustakaan.alamat);
    console.log("Jumlah Buku:", perpustakaan.jumlahBuku);
    console.log("Jumlah Pengunjung:", daftarPengunjung.length);
  }
};

sistemPerpustakaan.tambahBuku("Laskar Pelangi", "Andrea Hirata");
sistemPerpustakaan.tambahBuku("Negeri 5 Menara", "Ahmad Fuadi");

console.log(sistemPerpustakaan.cariBuku("Laskar Pelangi"));
console.log("Total buku:", sistemPerpustakaan.hitungTotalBuku());

sistemPerpustakaan.tampilkanInfo()
// bagian loop saya pakai ai karna masihh bingung masih belom paham maaf kalo ngga faham 