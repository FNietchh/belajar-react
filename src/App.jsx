import Kelulusan from './Kelulusan'

function App() {
  const siswa_kelas = [
    {
      NISN: "2122.10.233",
      nama: "Lirhas Gantenkz",
      kelas: "12 RPL",
      nilai: [100, 90, 95, 98, 98, 100]
    },
    {
      NISN: "2122.10.234",
      nama: "Atta Halilintar",
      kelas: "12 RPL",
      nilai: []
    },
    {
      NISN: "2122.10.235",
      nama: "Windah Basudara",
      kelas: "12 Gamer",
      nilai: []
    },
    {
      NISN: "2122.10.236",
      nama: "Cristiano Ronaldo ",
      kelas: "12 Efootball",
      nilai: []
    },
    {
      NISN: "2122.10.237",
      nama: "Lionel Messi",
      kelas: "12 Menejemen",
      nilai: []
    }
  ];
  let total_siswa = siswa_kelas.length;
  for (let j = 0; j < total_siswa; j++) {
    if (j === 0) {
      continue; 
    }  else {
      for (let x = 0; x < siswa_kelas[0].nilai.length; x++) {
        siswa_kelas[j].nilai.push(Math.floor(Math.random() * 51) + 50);
      }
    }
  } 
  for (let i = 0; i < total_siswa; i++) {
    let get_val = siswa_kelas[i].nilai;
    let total_val = get_val.reduce((acc, curr) => acc + curr, 0);
    let rate_val = total_val / get_val.length;
    siswa_kelas[i].nilai_rata2 = rate_val;
  }
	return (
		<div>
		  <h3>Daftar Kelulusan Siswa</h3>
		  <ul>
		    {
		      siswa_kelas.map(
		        (siswa, index) => (
		          <li key = {index}>
		            <Kelulusan NISN = {siswa.NISN} nama = {siswa.nama} kelas = {siswa.kelas} nilai = {siswa.nilai} rata2 = {siswa.nilai_rata2}
		            />
		          </li>
		        )
		      )
		    }
		  </ul>
		</div>
	);
}

export default App;