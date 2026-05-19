
const { createApp, ref } = Vue;
createApp({
  setup() {
    const dataPengguna = [
      {
        id: 1,
        nama: "Rina Wulandari",
        email: "rina@ut.ac.id",
        password: "rina123",
        role: "UPBJJ-UT",
        lokasi: "UPBJJ Jakarta",
      },
      {
        id: 2,
        nama: "Agus Pranoto",
        email: "agus@ut.ac.id",
        password: "agus123",
        role: "UPBJJ-UT",
        lokasi: "UPBJJ Makassar",
      },
      {
        id: 3,
        nama: "Siti Marlina",
        email: "siti@ut.ac.id",
        password: "siti123",
        role: "Puslaba",
        lokasi: "Pusat",
      },
      {
        id: 4,
        nama: "Doni Setiawan",
        email: "doni@ut.ac.id",
        password: "doni123",
        role: "Fakultas",
        lokasi: "FISIP",
      },
      {
        id: 5,
        nama: "Admin SITTA",
        email: "admin@ut.ac.id",
        password: "admin123",
        role: "Administrator",
        lokasi: "Pusat",
      },
    ];

    const emailLogin = ref("");
    const passwordLogin = ref("");
    const handleLogin = () => {
      console.log(dataPengguna)
      const userLogin = dataPengguna.find((user) => {
        return (
          user.email === emailLogin.value &&
          user.password === passwordLogin.value
        );
      });
      if (userLogin) {
        window.location.href = "dashboard.html";
      } else {
        alert("Login gagal perikasa email dan password");
      }
    };
    return {
       emailLogin,
       passwordLogin,
       handleLogin
    };
  },
}).mount("#root");
