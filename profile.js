// GOALS DONUT
new Chart(document.getElementById('goalsChart'), {
  type: 'doughnut',
  data: {
    labels: ['Completed', 'In Progress'],
    datasets: [{
      data: [65, 35],
      backgroundColor: ['#1f5b2e', '#cfe4d3']
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  }
});

// CHALLENGE BAR
new Chart(document.getElementById('challengeChart'), {
  type: 'bar',
  data: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'Completed Challenges',
      data: [2, 4, 3, 5],
      backgroundColor: '#1f5b2e'
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

// CALCULATOR HISTORY LINE
new Chart(document.getElementById('calculatorChart'), {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Calculator Usage',
      data: [3, 6, 4, 8, 5],
      borderColor: '#1f5b2e',
      fill: false,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});
