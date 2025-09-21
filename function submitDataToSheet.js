function submitDataToSheet(entry) {
  fetch('https://script.google.com/macros/s/AKfycbwsiWV5NLIOw4INifT2dLmLbWCqvhDss_J2mAitKTAp2zoHt2coT0XPMuZu7R3jTi7u9A/exec', {
    method: 'POST',
    body: JSON.stringify(entry),
    headers: {
      'Content-Type': 'application/json'
    }
  })
  .then(res => res.text())
  .then(res => {
    alert('Laporan tanam berhasil dikirim ke Google Sheet!');
  })
  .catch(err => {
    alert('Gagal mengirim ke Google Sheet!');
  });
}

// Event submit form
const form = document.getElementById('plantingForm');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Ambil data dari form
  const entry = {
    growerLeader: document.getElementById('growerLeader').value,
    korlap: document.getElementById('korlap').value,
    hybrid: document.getElementById('hybrid').value,
    lokasi: document.getElementById('lokasi').value,
    blok: document.getElementById('blok').value,
    namaPetani: document.getElementById('namaPetani').value,
    noHP: document.getElementById('noHP').value,
    luas: document.getElementById('luas').value,
    tanggalTanam: document.getElementById('tanggalTanam').value,
    tanamanSebelumnya: document.getElementById('tanamanSebelumnya').value,
    olahTanah: document.getElementById('olahTanah').value,
    bedding: document.getElementById('bedding').value,
    rasio: document.getElementById('rasio').value,
    kmlKeBroker: document.getElementById('kmlKeBroker').value
  };

  // Kirim ke Google Sheet
  submitDataToSheet(entry);

  form.reset(); // Reset form
});