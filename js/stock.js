const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const container = document.getElementById("container");

function displayBook() {
  const book = dataBahanAjar.find((book) => book.kodeBarang == id);
  if (book) {
    container.innerHTML = ` 
         <div class="col-md-6 col-lg-4 col-10 mb-2">
              <img
                src="${book.cover}"
                alt=""
                width="100%"
                height="300px"
              />
        </div>
            <div class="col-md-6 col-10">
              <p class="fw-bold fs-2">${book.namaBarang}</p>
              <table class="table table-bordered">
                <tbody>
                  <tr>
                    <td>Kode Lokasi</td>
                    <td>${book.kodeLokasi}</td>
                  </tr>

                  <tr>
                    <td>Kode Buku</td>
                    <td>${book.kodeBarang}</td>
                  </tr>

                  <tr>
                    <td>Jenis Barang</td>
                    <td>${book.jenisBarang}</td>
                  </tr>

                  <tr>
                    <td>Edisi</td>
                    <td>${book.edisi}</td>
                  </tr>

                  <tr>
                    <td>Stok</td>
                    <td>${book.stok}</td>
                  </tr>
                </tbody>
              </table>
           
            </div>`;
  }
}
displayBook();
