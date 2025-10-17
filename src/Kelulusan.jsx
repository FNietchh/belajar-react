function Kelulusan({NISN, nama, kelas, nilai, rata2}) {
  const status = rata2 >= 70 ? "Lulus" : "Tak Lulus";
  return (
    <div>
      <p>
        <strong>NISN:</strong> {NISN}
      </p>
      <p>
        <strong>Nama:</strong> {nama}
      </p>
      <p>
        <strong>Kelas:</strong> {kelas}
      </p>
      <p>
        <strong>Nilai:</strong> {nilai.join(", ")}
      </p>
      <p>
        <strong>Rata-rata:</strong> {Math.round(rata2)} 
      </p>
      <p 
        style = {
          {
            color: rata2 >= 70 ? "green" : "red", 
            fontWeight: 'bold'
          }
        } 
      > 
        <strong>Status:</strong> {status} 
      </p> 
      <hr />
    </div>
  )
}

export default Kelulusan;