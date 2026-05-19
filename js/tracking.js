
const { createApp, ref } = Vue;
const packetDetailComponent = {
  props: ["findPacket"],
  template: `<table class="table table-bordered">
                 <tbody>
                   <tr>
                     <td>Nomor DO</td>
                     <td>{{findPacket.nomorDO}}</td>
                   </tr>

                   <tr>
                     <td>Nama Penerima</td>
                     <td>{{findPacket.nama}}</td>
                   </tr>

                   <tr>
                     <td>Status Paket</td>
                     <td>{{findPacket.status}}</td>
                   </tr>

                   <tr>
                     <td>Tanggal Kirim / Ekspedisi</td>
                     <td>{{findPacket.tanggalKirim}}/ {{findPacket.ekspedisi}}</td>
                   </tr>

                   <tr>
                     <td>Total</td>
                     <td>{{findPacket.total}}</td>
                   </tr>
                 </tbody>
               </table>`,
};

const timeLineComponent = {
  props: ["findTimeLine"],
  template: `<div class="timeline">
                <div class="timeline-item">
                  <div class="h5">{{findTimeLine.waktu}}</div>
                  <p class="text-muted">
                  {{findTimeLine.keterangan}}
                  </p>
                </div>
              </div>`,
};
createApp({
  components: { packetDetailComponent, timeLineComponent },
  setup() {
    const dataTracking = {
      2023001234: {
        nomorDO: "2023001234",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE",
        tanggalKirim: "2025-08-25",
        paket: "0JKT01",
        total: "Rp 180.000",
        perjalanan: [
          {
            waktu: "2025-08-25 10:12:20",
            keterangan:
              "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka",
          },
          {
            waktu: "2025-08-25 14:07:56",
            keterangan: "Tiba di Hub: TANGERANG SELATAN",
          },
          {
            waktu: "2025-08-25 10:12:20",
            keterangan: "Diteruskan ke Kantor Jakarta Selatan",
          },
        ],
      },
      2023005678: {
        nomorDO: "2023001234",
        nama: "Agus Pranoto",
        status: "Dikirim",
        ekspedisi: "Pos Indonesia",
        tanggalKirim: "2025-08-25",
        paket: "0UPBJJBDG",
        total: "Rp 220.000",
        perjalanan: [
          {
            waktu: "2025-08-25 10:12:20",
            keterangan:
              "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka",
          },
          {
            waktu: "2025-08-25 14:07:56",
            keterangan: "Tiba di Hub: TANGERANG SELATAN",
          },
          {
            waktu: "2025-08-25 16:30:10",
            keterangan: "Diteruskan ke Kantor Kota Bandung",
          },
          {
            waktu: "2025-08-26 12:15:33",
            keterangan: "Tiba di Hub: Kota BANDUNG",
          },
          {
            waktu: "2025-08-26 15:06:12",
            keterangan: "Proses antar ke Cimahi",
          },
          {
            waktu: "2025-08-26 20:00:00",
            keterangan: "Selesai Antar. Penerima: Agus Pranoto",
          },
        ],
      },
    };
    const nomorDo = ref("");
    const packetDetail = ref(null);
    const timeLineDetail = ref("");
    const handleSearchPacket = () => {
      packetDetail.value = dataTracking[nomorDo.value];
      timeLineDetail.value = dataTracking[nomorDo.value].perjalanan;
      console.log(timeLineDetail);
    };
    return {
      nomorDo,
      packetDetail,
      timeLineDetail,
      handleSearchPacket,
    };
  },
}).mount("#root");
