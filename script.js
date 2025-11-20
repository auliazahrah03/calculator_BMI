let chart;

// Mulai animasi loading
function startCalculation() {
  const weight = document.getElementById("weight").value;
  const age = document.getElementById("age").value;
  const height = document.getElementById("height").value;

  if (!weight || !age || !height) {
    alert("Semua form harus diisi!");
    return;
  }

  document.getElementById("home").classList.add("hidden");
  document.getElementById("loading").classList.remove("hidden");

  setTimeout(() => {
    calculateBMI();
  }, 2000);
}

function calculateBMI() {
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);

  let status;

  if (bmi < 18.5) status = "Kurus";
  else if (bmi <= 24.9) status = "ideal";
  else if (bmi <= 29.9) status = "Kelebihan Berat";
  else status = "Obesitas";

  document.getElementById("loading").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("result-status").innerText = status;
  document.getElementById("result-bmi").innerText = bmi;

  renderChart(bmi);
}

// Chart BMI
function renderChart(bmi) {
  const ctx = document.getElementById("bmiChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["BMI Kamu"],
      datasets: [{
        data: [bmi, 40 - bmi],
        backgroundColor: ["#7b62ff", "#eaeaea"]
      }]
    }
  });
}

// Reset Program
function resetForm() {
  location.reload();
}

// Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("change", () => {
  document.body.classList.toggle("dark");
});
