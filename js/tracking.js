const nomorDoInput = document.getElementById("nomor-do");
const tableInfoTracking = document.getElementById("table-info-tracking");
const timelineContainer = document.getElementById("timeline-container");
const formSearch = document.getElementById("form-search");
function searchPacket() {
  const findPacket = dataTracking[nomorDoInput.value];
  if (findPacket) {
    tableInfoTracking.innerHTML = `   <table class="table table-bordered">
                <tbody>
                  <tr>
                    <td>Nomor DO</td>
                    <td>${findPacket.nomorDO}</td>
                  </tr>

                  <tr>
                    <td>Nama Penerima</td>
                    <td>${findPacket.nama}</td>
                  </tr>

                  <tr>
                    <td>Status Paket</td>
                    <td>${findPacket.status}</td>
                  </tr>

                  <tr>
                    <td>Tanggal Kirim / Ekspedisi</td>
                    <td>${findPacket.tanggalKirim}/ ${findPacket.ekspedisi}</td>
                  </tr>

                  <tr>
                    <td>Total</td>
                    <td>${findPacket.total}</td>
                  </tr>
                </tbody>
              </table>`;
    let templateTimeline = "";
    for (timeline of findPacket.perjalanan) {
      templateTimeline += ` <div class="timeline">
                <div class="timeline-item">
                  <div class="h5">${timeline.waktu}</div>
                  <p class="text-muted">
                  ${timeline.keterangan}
                  </p>
                </div>
              
              </div>`;
    }
    timelineContainer.innerHTML=templateTimeline;
  }
  else {
    alert("Paket tidak ditemukan")
  }

}
formSearch.addEventListener("submit", function (event) {
  event.preventDefault();
  searchPacket();
});
