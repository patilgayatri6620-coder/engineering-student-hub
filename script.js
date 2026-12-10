const voltageInput = document.getElementById("voltage");
const resistanceInput = document.getElementById("resistance");
const result = document.getElementById("result");
const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", () => {
  const voltageText = voltageInput.value.trim();
  const resistanceText = resistanceInput.value.trim();

  if (voltageText === "" || resistanceText === "") {
    result.textContent = "Please enter both voltage and resistance.";
    return;
  }

  const voltage = Number(voltageText);
  const resistance = Number(resistanceText);

  if (!Number.isFinite(voltage) || !Number.isFinite(resistance) ||
      voltage < 0 || resistance <= 0) {
    result.textContent = "Enter valid values. Resistance must be greater than zero.";
    return;
  }

  const current = voltage / resistance;
  result.textContent = `Current = ${current.toFixed(2)} amperes (A)`;
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
