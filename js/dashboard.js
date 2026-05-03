  const containerCard = document.getElementById("container-card");
      const containerGretting = document.getElementById("container-gretting");
      let templateCard = "";
      for (const book of dataBahanAjar) {
        templateCard += ` <div class="mb-2 col-lg-3 col-md-4 col-6">
                <div class="card">
                    <img src="${book.cover}" alt="cover" width="100%" height="300px">
                    <div class="card-body">
                         <div class="mb-2 d-flex justify-content-end">
                            <span class="mx-2">${book.kodeLokasi}</span>
                            <span>${book.kodeBarang}</span>
                        </div>
                       
                        <p class="mb-2 text-center fw-bold">${book.namaBarang}</p>
                        <div class="mb-2 d-flex justify-content-between">
                            <span>Jenis</span>
                            <span>${book.jenisBarang}</span>
                        </div>
                        
                        <div class="mb-2 d-flex justify-content-between">
                            <span>Edisi</span>
                            <span>${book.edisi}</span>
                        </div>

                        
                        <div class="mb-2 d-flex justify-content-between">
                            <span>Stok</span>
                            <span>${book.stok}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                    <a href="https://wirawancandra631.github.io/tugas-1-pemrograman-berbasis-web.github.io/stock.html?id=${book.kodeBarang}" class="btn btn-sm btn-primary rounded-pill">Detail</a>
                    </div>
                </div>
            </div>`;
      }
      containerCard.innerHTML = templateCard;
      function displayGretting() {
        const Hours = new Date().getHours();
        if (Hours > 0 && Hours <= 9) {
          containerGretting.innerHTML = "<p>Selamat Pagi</p>";
        } else if (Hours > 9 && Hours <= 16) {
          containerGretting.innerHTML = "<p>Selamat Siang</p>";
        } else {
          containerGretting.innerHTML = "<p>Selamat Malam</p>";
        }
      }
      displayGretting();
