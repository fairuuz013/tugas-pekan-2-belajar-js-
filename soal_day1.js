//Soal 1
// let namaTeman = ['fais ', 'bian ', 'prabowo', 'nopal ', 'nicole ' ]
// // console.log(namaTeman[4]) 
// // console.log(namaTeman[0])
// // console.log(namaTeman.length)

//soal 2 
// let hobiAing = ['reeding ', 'gym', 'nonton movie' ]
// // hobiAing.push ('main catur ')
// console.log(hobiAing)

//soal 3
// let mataPelajran = ['pjok ', 'fisika ', 'kimia', 'sbk']
// mataPelajran.pop ()
// console.log(mataPelajran)

//soal 4
// let angka = [1, 2, 3, 4, 5,]
// for(let i = 0; i < angka.length; i++) {
//     console.log('angka ke-' + (i+1) + ': ' + angka[i]);
// }
 

//soal 5
// let kota = ['bandung', 'bekasi', 'jakarta', 'yogyakarta']
// let posisi = kota.indexOf('bekasi ')
// console.log(posisi)


// soal 6

// let film = ['kimi no nawa', 'haikyuu', 'naruto', 'jujutsu kaisen' ]
// film[1] = 'detevtive conan'
// console.log(film)

// //soal 7    ' 
// let olagraga = ['bersepda ','belaDiriSilat', 'lari ' ]
// olagraga.unshift ('renang')
// console.log(olagraga)

//soal 8 
// let bulan = ['januari', 'februari', 'maret', 'april', 'mei']
// let bulanPertama = bulan.shift ()
// console.log(bulanPertama)
// console.log(bulan)

// // soal 9 
// let grup1 = ['mullyouknow', 'fufufafa']
// let grup2 = [' prawowo ', ' mana 19 juta perkerja nya ']
// let gabungGrup = grup1.concat(grup2)
// console.log(gabungGrup)


//soal 10 
// let alfabet = ['a', 'b', 'c', 'd', 'e']
// urutan = alfabet.reverse()
// console.log(urutan)

//soal 11 
// let alfabet = ['e', 'd', 'c', 'b', 'a']
// urutan = alfabet.sort()
// console.log(urutan)


//soal 12
// let daftarPelajaran = ['pjok', 'fisika', 'kimia', 'sbk'];

// function cekMataPelajaran(mataPelajaran) {
//     if (mataPelajaran.includes('fisika')) {
//         console.log('fisika ada di daftar mata pelajaran');
//     } else {
//         console.log('fisika tidak ada di daftar mata pelajaran');        
//     }
// } 

// cekMataPelajaran(daftarPelajaran);

// //soal 13
// let hari = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu']
// // let kerja = hari.slice(1,3)
// console.log(kerja)


//soal 14
// let negara = ['Indonesia', 'Jepang', 'Brasil', 'Mesir', 'Kanada'];
// negara.forEach(function(negara, index) {
//     console.log(`Negara ke-${index + 1}: ${negara}`);
// });

//soal 15 
// let angka = [2, 5, 8, 10];
// let kuadrat = angka.map(function(num) {
//     return num * num;
// });
// console.log(kuadrat); 


//soal 16
// let nilaiUjian = [65, 85, 55, 90, 70, 45];
// let lulus = nilaiUjian.filter(function(nilai) {
//     return nilai >= 70;
// });
// console.log(lulus); 

//soal 17 
// let hargaBarang = [25000, 15000, 50000, 12000, 30000];
// let totalHarga = hargaBarang.reduce(function(total, harga) {
//     return total + harga;
// }, 0);
// // console.log(totalHarga); 


//soal 18 
// let namaTeman = ['Budi', 'Siti', 'Ahmad', 'Dewi', 'Rina'];
// let cariTeman = namaTeman.find(function(nama) {
//     return nama[0] === 'A'
// });
// console.log(cariTeman);


//soal 19 
// let tinggiBadan = [165, 172, 158, 180, 155];
// let adaTinggi = tinggiBadan.some(function(tinggi) {
//     return tinggi > 170;
// });
// let semuaTinggi = tinggiBadan.every(function(tinggi) {
//     return tinggi > 150;
// });
// console.log("Ada yang tinggi di atas 170cm:", adaTinggi); 
// console.log("Semua tinggi di atas 150cm:", semuaTinggi);



//soal 20
// let angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let hasil = angka
//     .filter(function(num) { 
//         return num % 2 !== 0; 
//     })
//     .map(function(num) { 
//         return num * 2; 
//     })
//     .reduce(function(total, num) { 
//         return total + num; 
//     }, 0);
// console.log(hasil); 
