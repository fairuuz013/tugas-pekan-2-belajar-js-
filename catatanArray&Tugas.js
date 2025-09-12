// Membuat array produk elektronik
// const products = ["Laptop", "Mouse", "Keyboard"];
//  products[0] = "edit laptop";

// console.log(products[0]); // Output: Laptop
// console.log(products.length); // Output: 


// products[0] = "edit laptop";
// console.table(products)

// contoh case foreach  1 - closure
// products.forEach(function(a,b,c){
//     products[b]= 'edit %{a}';
//     console.table(c)
// })


//contoh casse foreach 2m- basic function 



// products.forEach(function(a,b,c) {
//     c.push('edit pake oush %{a}')
//     c.pop()
// } );
// console.table(products)







// CATATAN REDUSE ===========================================================================
// let penjulan = [5,4,3,2,1,6,15];
// let totalPenjualan = penjulan.reduce(function(a,b,c,d) {
//     console.log(`Index: ${c}, Value Terbaru: ${a}, Element/Item: ${b} Array => ${d} `);
//     let hasil = a + b;
//     return hasil;               
// },15);

// console.log(totalPenjualan);
//===========================================================================================


// console.table({
//     Tugas:"Silahkan Explorasi Metode Metode ini",
//     Tugas_1:"Inisialisai Ulang Array By Index",
//     Tugas_2:"Pahami .push()" ,
//     Tugas_3:"Pahami .pop()",
//     Tugas_4:"Pahami .shift()",
//     Tugas_5:"Pahami .unshift()",
//     Tugas_6:"Pahami .splice()",",
//     Tugas_7:"Pahami .slice()",
//     Tugas_8:"Pahami .map()
//     Tugas_9:"Pahami .forEach()",
//     Tugas_10:"Pahami .indexOf()",
//     Tugas_11:"Pahami .includes()",
//     Tugas_12:"Pahami .concat()",
//     Tugas_13:"Pahami .join()",
//     Tugas_14:"Pahami .reverse()",
//     Tugas_15:"Pahami .sort()",
//     Tugas_16:"Pahami .filter()",
//     Tugas_17:"Pahami .reduce()",
//     Tugas_18:"Pahami .find()",
//     Tugas_19:"Pahami .some()",
//     Tugas_20:"Pahami .every()",
//     Tugas_21:"Pahami .findIndex()",
//     Tugas_22:"Pahami .flat()",
//     Tugas_23:"Pahami .flatMap()",
//     Tugas_24:"Pahami Spread [...buah, ...sayur,]",
//     Tugas_25:"Pahami Destructuring Array",
// })


//ini adalah soal latihan saya 


//1
// let makanan = ['ayam geprek ', 'mie ayam ', 'bakso ']
// makanan = ['indomie ', 'nasi goreng ', 'batagor ']
// console.log(makanan)
// console.log (makanan.length)



//2
// let makanan = ['ayam geprek ', 'mie ayam ', 'bakso ']
// makanan.push ('nasi goreng ')
// console.log (makanan)

// 3 
// let makanan = ['ayam geprek ', 'mie ayam ', 'bakso ', 'nasi goreng ', 'batagor' ]
// makanan.pop ()
// console.log (makanan)

// 4 
// let hokage = ['hasirama ', 'sarutobi ', 'minato', 'herusei']
// hokage.shift ()
// console.log (hokage)

// // 5
// hokage.unshift ('naruto ')
// console.log (hokage)


// // 6 
// let mobil = ['ferrari ', 'merci ', 'redbull ', 'astonMartin']
// mobil.splice (2.4)
// console.log (mobil)



// 7 
// let minuman = ['boba ', 'teh poci ', 'pop ice ',]
// console.log(minuman.slice(0,2))



// 8 
// let angka = [1,2,3]
// let kali2 = angka.map (x => x * 2)
// console.log(kali2) 


// 9 
// let motor = ['ducati ', 'honda', 'ktm']
// motor.forEach(x => console.log('motor ', x)) 


// 10 
// let pesawatTempur = ['f22 ', 'f16', 'su57']
// console.log(pesawatTempur.indexOf('f16'))


// 11
// let angka = [67, 7, 44, 23]
// console.log(angka.includes(23))




//12 
// let  a =[1,2,3], b =[4,5,6]
// console.log(a.concat(b))

// 13 
// let klubBola = ['Real Madrid ', 'Real Betis ', 'Barcelona']
// console.log (klubBola.join ('-'))



// //14 
// let angka = [1,2,3,4,5]
// console.log(angka.reverse())

// 15 
// let angkaAcak = [3, 2, 5, 1, 4, 6, 8, 7]
// console.log(angkaAcak.sort())


// 16
// let angka = [1,2,3,4];
// let ganjil = angka.filter(x => x % 3 === 1);
// console.log(ganjil); 

// //untuk contoh ganjil 

// let angka2= [1,2,3,4];
// let genap = angka.filter(x => x % 2 === 0);
// console.log(genap); 


// 17 
// let angka = [1,2,3];
// let total = angka.reduce((a,b)=>a+b,0);
// console.log(total); 

//18 
// let minuman = ["teh", "kopi", "jus"];

// // Ada ga yang "kopi"?
// console.log(minuman.some(item => item === "kopi"));
// // true

// // Ada ga yang "susu"?
// console.log(minuman.some(item => item === "susu"));
// // false
 
// //19 
// let angka = [2, 4, 6];

// // Cek apakah semua genap
// console.log(angka.every(item => item % 2 === 0));
// // true

// // Kalau ada satu aja ganjil
// console.log([2,3,6].every(item => item % 2 === 0));
// // false


//20
// let nama = ["Andi", "Budi", "Cici"];

// // Cari index nama yang panjang > 4
// console.log(nama.findIndex(item => item.length > 4));
// // 0 (Andi)

// // Kalau ga ketemu
// console.log(nama.findIndex(item => item === "Eko"));
// // -1



// 21
// let arrayAcak = ['pisang', 'keju', ['papaya'], 'mangga', ['daging']]
// console.log(arrayAcak.flat())


//22
// let kalimat = ["halo dunia", "belajar js"];

// // Pisahin tiap kata
// let hasil = kalimat.flatMap(item => item.split(" "));
// console.log(hasil);
// // ["halo", "dunia", "belajar", "js"]


//23            
// let buah = ["apel", "jeruk"];
// let sayur = ["wortel", "bayam"];
// console.log(buah.concat(sayur));
// // ["apel", "jeruk", "wortel", "bayam"]



// //24
// // Gabung pake spread
// let gabungan = [...buah, ...sayur];
// console.log(gabungan);
// // ["apel", "jeruk", "wortel", "bayam"]




 //25
// let mobilF1 = ['ferarri', 'redbull', 'alpine ', 'MCL ']
// let [ferarri, redbull] = mobilF1
// console.log(ferarri, redbull) 









//STUDI CASE 

 //push()" ,
//.pop()",
//.shift()",
//.unshift()",
// .splice()",",
//  .slice()


// //si fufu mau nambah menu restorannya 
// let menu = ['Pisang Goreng ', 'Ayam Geprek ', 'Nasi Goreng ', 'Mie Ayam ', 'Sate Ayam']     // PAKE PUSH 
// // menu.push ('Taican ')
// // console.log(menu)

// // si fufu mau ganti menu sate ayam nah
// // menu.pop ()
// // // console.log(menu)

// // karna si fufu ini katanya menu pisang goreng itu cuman cuci uafsdsa
// // menu.shift ()
// // console.log (menu)

// // // si fufu ini mau nambahin menu buat ganti pisang goreng 
// //  menu.unshift ('Pisang Bakar ')
// //  console.log (menu)

// // si fufu ini ngga suka sama menu mie ayam sama sate mau di ganti bakso rudal 
// // menu.splice (3,4, 'Bakso rudal')
// // console.log (menu)

// // karna si fufu mau menu nya itu bisa ke highlight di mau menu pisang goreng nya doang 
// // console.log(menu.slice(0,1)) 



