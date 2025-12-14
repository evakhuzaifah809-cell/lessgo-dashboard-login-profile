const menuItems = document.querySelectorAll('.menu-item');
const pages = document.querySelectorAll('.page');
const calcButtons = document.querySelectorAll('.calc-btn');

let dashboardLoaded = false;

/* =======================
   SIDEBAR NAVIGATION
======================= */
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    pages.forEach(p => p.classList.remove('active-page'));
    const targetPage = document.getElementById(item.dataset.page);
    targetPage.classList.add('active-page');

    // 🔥 load dashboard chart ONLY when dashboard opened
    if (item.dataset.page === 'dashboard') {
      loadDashboardCharts();
    }
  });
});

/* =======================
   CALCULATOR MENU
======================= */
calcButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    calcButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    pages.forEach(p => p.classList.remove('active-page'));
    document.getElementById(btn.dataset.target).classList.add('active-page');
  });
});

/* =======================
   BACK TO CALCULATOR
======================= */
function backToCalculator() {
  pages.forEach(p => p.classList.remove('active-page'));
  document.getElementById('calculator').classList.add('active-page');
  calcButtons.forEach(b => b.classList.remove('active'));
}

/* =======================
   CALCULATIONS
======================= */
function hitungKarbon() {
  const kategori = document.getElementById('kategori').value;
  const jarak = document.getElementById('jarak').value;

  const faktor = { motor: 0.09, mobil: 0.21, transum: 0.05 };
  const hasil = jarak * faktor[kategori];

  document.getElementById('hasil').innerText =
    `Jejak karbon: ${hasil.toFixed(2)} kg CO₂`;
}

function hitungListrik() {
  const kwh = document.getElementById('kwh').value;
  const hasil = kwh * 0.85;

  document.getElementById('hasil-listrik').innerText =
    `Jejak karbon: ${hasil.toFixed(2)} kg CO₂ / bulan`;
}

function hitungKonsumsi() {
  const jenis = document.getElementById('jenis-konsumsi').value;
  const jumlah = document.getElementById('jumlah-konsumsi').value;

  const faktor = { telur: 0.5, ikan: 1.3, daging: 3.3 };
  const hasil = jumlah * faktor[jenis];

  document.getElementById('hasil-konsumsi').innerText =
    `Jejak karbon: ${hasil.toFixed(2)} kg CO₂`;
}

/* =======================
   DASHBOARD CHARTS
======================= */
function loadDashboardCharts() {
  if (dashboardLoaded) return;
  dashboardLoaded = true;

  // GOALS
  new Chart(document.getElementById('goalsChart'), {
    type: 'doughnut',
    data: {
      labels: ['Tercapai', 'Sisa'],
      datasets: [{
        data: [65, 35],
        backgroundColor: ['#2e7d32', '#cfe4d3']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } }
    }
  });

  // COMMUNITY
  new Chart(document.getElementById('communityChart'), {
  type: 'doughnut',
  data: {
    labels: ['Challenge', 'Community'],
    datasets: [{
      data: [40, 60],
      backgroundColor: ['#1f5b2e', '#81c784']
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false }   // 🔥 PENTING
    }
  }
});

  // HISTORY
  new Chart(document.getElementById('historyChart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'],
      datasets: [{
        label: 'Jejak Karbon (kg CO₂)',
        data: [12, 10, 9, 7, 6],
        borderColor: '#1f5b2e',
        backgroundColor: 'rgba(31,91,46,0.2)',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

let currentCommunity = '';

function openChat(name) {
  currentCommunity = name;
  pages.forEach(p => p.classList.remove('active-page'));
  document.getElementById('chat').classList.add('active-page');
  document.getElementById('chat-title').innerText = name;
  document.getElementById('chatMessages').innerHTML = '';
}

function backToCommunity() {
  pages.forEach(p => p.classList.remove('active-page'));
  document.getElementById('community').classList.add('active-page');
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  if (!input.value.trim()) return;

  const msg = document.createElement('div');
  msg.className = 'message';
  msg.innerText = input.value;

  document.getElementById('chatMessages').appendChild(msg);
  input.value = '';
}

function openAddCommunity() {
  alert('Fitur Add Community (Coming Soon)');
}

