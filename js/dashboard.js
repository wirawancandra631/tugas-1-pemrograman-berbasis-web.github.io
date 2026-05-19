
const { createApp, ref } = Vue;
const cardBook = {
  props: ["cover", "kodeBarang","kodeLokasi", "namaBarang", "jenisBarang", "edisi", "stok"],
  template: `<div class="mb-2 col-lg-3 col-md-4 col-6">
               <div class="card">
                   <img :src="cover" alt="cover" width="100%" height="300px">
                   <div class="card-body">
                        <div class="mb-2 d-flex justify-content-end">
                           <span class="mx-2">{{kodeLokasi}}</span>
                           <span>{{kodeBarang}}</span>
                       </div>

                       <p class="mb-2 text-center fw-bold">{{namaBarang}}</p>
                       <div class="mb-2 d-flex justify-content-between">
                           <span>Jenis</span>
                           <span>{{jenisBarang}}</span>
                       </div>

                       <div class="mb-2 d-flex justify-content-between">
                           <span>Edisi</span>
                           <span>{{edisi}}</span>
                       </div>

                       <div class="mb-2 d-flex justify-content-between">
                           <span>Stok</span>
                           <span>{{stok}}</span>
                       </div>
                   </div>
                   <div class="card-footer">
                   <a :href="'/stock.html?id=' + kodeBarang" class="btn btn-sm btn-primary rounded-pill">Detail</a>
                   </div>
               </div>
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
    return {
      dataBahanAjar
    }
  },
}).mount("#root");
