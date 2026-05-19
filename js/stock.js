// const params = new URLSearchParams(window.location.search);
// const id = params.get("id");
// const container = document.getElementById("container");

// function displayBook() {
//   const book = dataBahanAjar.find((book) => book.kodeBarang == id);
//   if (book) {
//     container.innerHTML = `
//          <div class="col-md-6 col-lg-4 col-10 mb-2">
//               <img
//                 src="${book.cover}"
//                 alt=""
//                 width="100%"
//                 height="300px"
//               />
//         </div>
//             <div class="col-md-6 col-10">
//               <p class="fw-bold fs-2">${book.namaBarang}</p>
//               <table class="table table-bordered">
//                 <tbody>
//                   <tr>
//                     <td>Kode Lokasi</td>
//                     <td>${book.kodeLokasi}</td>
//                   </tr>

//                   <tr>
//                     <td>Kode Buku</td>
//                     <td>${book.kodeBarang}</td>
//                   </tr>

//                   <tr>
//                     <td>Jenis Barang</td>
//                     <td>${book.jenisBarang}</td>
//                   </tr>

//                   <tr>
//                     <td>Edisi</td>
//                     <td>${book.edisi}</td>
//                   </tr>

//                   <tr>
//                     <td>Stok</td>
//                     <td>${book.stok}</td>
//                   </tr>
//                 </tbody>
//               </table>

//             </div>`;
//   }
// }
// displayBook();

const { createApp, ref, watch } = Vue;
const cardBook = {
  props: ["book"],
  template: `<div class="col-md-6 col-lg-4 col-10 mb-2">
               <img
                 :src=book.cover
                 alt=""
                 width="100%"
                 height="300px"
               />
         </div>
             <div class="col-md-6 col-10">
               <p class="fw-bold fs-2">{{book.namaBarang}}</p>
               <table class="table table-bordered">
                 <tbody>
                   <tr>
                     <td>Kode Lokasi</td>
                     <td>{{book.kodeLokasi}}</td>
                   </tr>

                   <tr>
                     <td>Kode Buku</td>
                     <td>{{book.kodeBarang}}</td>
                   </tr>

                   <tr>
                     <td>Jenis Barang</td>
                     <td>{{book.jenisBarang}}</td>
                   </tr>

                   <tr>
                     <td>Edisi</td>
                     <td>{{book.edisi}}</td>
                   </tr>

                   <tr>
                     <td>Stok</td>
                     <td>{{book.stok}}</td>
                   </tr>
                 </tbody>
               </table>

             </div>`,
};
createApp({
  components: { cardBook },
  setup() {
    const dataBahanAjar = [
      {
        kodeLokasi: "0TMP01",
        kodeBarang: "ASIP4301",
        namaBarang: "Pengantar Ilmu Komunikasi",
        jenisBarang: "BMP",
        edisi: "2",
        stok: 548,
        cover: "img/pengantar_komunikasi.jpg",
      },
      {
        kodeLokasi: "0JKT01",
        kodeBarang: "EKMA4216",
        namaBarang: "Manajemen Keuangan",
        jenisBarang: "BMP",
        edisi: "3",
        stok: 392,
        cover: "img/manajemen_keuangan.jpg",
      },
      {
        kodeLokasi: "0SBY02",
        kodeBarang: "EKMA4310",
        namaBarang: "Kepemimpinan",
        jenisBarang: "BMP",
        edisi: "1",
        stok: 278,
        cover: "img/kepemimpinan.jpg",
      },
      {
        kodeLokasi: "0MLG01",
        kodeBarang: "BIOL4211",
        namaBarang: "Mikrobiologi Dasar",
        jenisBarang: "BMP",
        edisi: "2",
        stok: 165,
        cover: "img/mikrobiologi.jpg",
      },
      {
        kodeLokasi: "0UPBJJBDG",
        kodeBarang: "PAUD4401",
        namaBarang: "Perkembangan Anak Usia Dini",
        jenisBarang: "BMP",
        edisi: "4",
        stok: 204,
        cover: "img/paud_perkembangan.jpeg",
      },
    ];
    const params = new URLSearchParams(window.location.search);
    const id = ref(params.get("id"));
   const  book = ref(dataBahanAjar.find((book) => book.kodeBarang == id.value));

    watch(id, (lama, baru) => {
      console.log(id);
    });
    return { book };
  },
}).mount("#root");
