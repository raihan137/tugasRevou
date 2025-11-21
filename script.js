console.log('script.js loaded');

document.addEventListener('DOMContentLoaded', () => {
  const upload = document.getElementById('uploadFoto');
  const preview = document.getElementById('previewFoto');
  const form = document.getElementById('messageForm');

  if (upload) {
    upload.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      if (!preview) return; // Tambahan: Cek apakah elemen preview ada
      const reader = new FileReader();
      reader.onload = ev => {
        if (preview) { // Tambahan: Cek lagi di dalam onload
          preview.innerHTML = '';
          const img = document.createElement('img');
          img.src = ev.target.result;
          img.style.maxWidth = '300px';
          preview.appendChild(img);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // Tambahan: Cek apakah elemen output ada sebelum mengakses textContent
      const namaEl = document.getElementById('outputNama');
      if (namaEl) namaEl.textContent = 'Nama: ' + (document.getElementById('nama').value || '');
      
      const tanggalEl = document.getElementById('outputTanggal');
      if (tanggalEl) tanggalEl.textContent = 'Tanggal Lahir: ' + (document.getElementById('tanggal').value || '');
      
      const gender = document.querySelector('input[name="gender"]:checked');
      const genderEl = document.getElementById('outputGender');
      if (genderEl) genderEl.textContent = 'Jenis Kelamin: ' + (gender ? gender.value : '');
      
      const pesanEl = document.getElementById('outputPesan');
      if (pesanEl) pesanEl.textContent = 'Pesan: ' + (document.getElementById('pesan').value || '');
    });
  }
});
