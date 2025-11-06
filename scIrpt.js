const biodataForm = document.getElementById('biodata-form');
const userSetup = document.getElementById('user-setup');
const mainApp = document.getElementById('main-app');
const displayName = document.getElementById('display-name');
const displayTarget = document.getElementById('display-target');
const glassCount = document.getElementById('glass-count');
const totalMl = document.getElementById('total-ml');
const drinkButton = document.getElementById('drink-button');
const progressBar = document.getElementById('progress-bar');
const progressPercent = document.getElementById('progress-percent');

// Standar 1 gelas = 250 ml
const glassMl = 250;

// Ambil data dari localStorage jika ada
let userData = JSON.parse(localStorage.getItem('hydrationData')) || null;

if (userData) {
  showMainApp();
  updateDisplay();
}

// Form submit - simpan biodata
biodataForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value;
  const target = document.getElementById('target').value;

  userData = {
    name,
    age,
    target: parseInt(target),
    total: 0
  };

  localStorage.setItem('hydrationData', JSON.stringify(userData));

  showMainApp();
  updateDisplay();
});

// Fungsi tampilkan halaman utama
function showMainApp() {
  userSetup.classList.add('hidden');
  mainApp.classList.remove('hidden');
}

// Tombol "Saya Sudah Minum!"
drinkButton.addEventListener('click', () => {
  userData.total += glassMl;
  localStorage.setItem('hydrationData', JSON.stringify(userData));
  updateDisplay();
});

// Update tampilan progres dan data
function updateDisplay() {
  displayName.textContent = userData.name;
  displayTarget.textContent = userData.target;
  glassCount.textContent = Math.floor(userData.total / glassMl);
  totalMl.textContent = userData.total;

  const percent = Math.min((userData.total / userData.target) * 100, 100);
  progressBar.style.width = percent + '%';
  progressPercent.textContent = percent.toFixed(0) + '%';
}
