// === USE PLACEHOLDER IMAGES DURING TESTS ===
if (navigator.userAgent.includes("Playwright")) {
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("img.money").forEach(img => {
      img.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQYGWNgYGD4DwABBAEAAGYlFQAAAABJRU5ErkJggg==";
    });
  });
}

let saleAmount = 0;
let totalTendered = 0;

const dueInput = document.getElementById("amount-due");
const receivedInput = document.getElementById("amount-received");
const calcBtn = document.getElementById("calculate-change");
const newSaleBtn = document.getElementById("newSale");
const totalBox = document.getElementById("totalChange");
const tenderedDisplay = document.getElementById("tenderedTotal");

const dollarsP  = document.getElementById("dollars-output");
const quartersP = document.getElementById("quarters-output");
const dimesP    = document.getElementById("dimes-output");
const nickelsP  = document.getElementById("nickels-output");
const penniesP  = document.getElementById("pennies-output");

document.getElementById("clearTendered").onclick = () => (receivedInput.value = "");

function clearOutputs() {
  dollarsP.textContent = "0";
  quartersP.textContent = "0";
  dimesP.textContent = "0";
  nickelsP.textContent = "0";
  penniesP.textContent = "0";

  document.getElementById("hundreds").textContent = "$100 Bills: 0";
  document.getElementById("fifties").textContent  = "$50 Bills: 0";
  document.getElementById("twenties").textContent = "$20 Bills: 0";
  document.getElementById("tens").textContent     = "$10 Bills: 0";
  document.getElementById("fives").textContent    = "$5 Bills: 0";
  document.getElementById("ones").textContent     = "$1 Bills: 0";

  document.getElementById("quarters-label-count").textContent = "0";
  document.getElementById("dimes-label-count").textContent    = "0";
  document.getElementById("nickels-label-count").textContent  = "0";
  document.getElementById("pennies-label-count").textContent  = "0";
}

function updateOutputs({ dollars, quarters, dimes, nickels, pennies }) {
  dollarsP.textContent = dollars;
  quartersP.textContent = quarters;
  dimesP.textContent = dimes;
  nickelsP.textContent = nickels;
  penniesP.textContent = pennies;

  document.getElementById("ones").textContent = `$1 Bills: ${dollars}`;
  document.getElementById("quarters-label-count").textContent = quarters;
  document.getElementById("dimes-label-count").textContent    = dimes;
  document.getElementById("nickels-label-count").textContent  = nickels;
  document.getElementById("pennies-label-count").textContent  = pennies;
}

calcBtn.addEventListener("click", () => {
  const due = parseFloat(dueInput.value);
  const received = parseFloat(receivedInput.value);

  if (saleAmount === 0 && due > 0) {
    saleAmount = due;
    totalTendered = 0;
  }

  if (isNaN(received) || received <= 0) return alert("Enter a valid tendered amount.");

  totalTendered += received;

  if (totalTendered < saleAmount) {
    totalBox.textContent = `Amount Owed: $${(saleAmount - totalTendered).toFixed(2)}`;
    tenderedDisplay.textContent = `Tendered So Far: $${totalTendered.toFixed(2)}`;
    tenderedDisplay.style.display = "block";
    clearOutputs();
    receivedInput.value = "";
    return;
  }

  const change = totalTendered - saleAmount;
  totalBox.textContent = `Change Due: $${change.toFixed(2)}`;
  tenderedDisplay.style.display = "none";

  let cents = Math.round(change * 100);
  const dollars = Math.floor(cents / 100); cents %= 100;
  const quarters = Math.floor(cents / 25); cents %= 25;
  const dimes = Math.floor(cents / 10);    cents %= 10;
  const nickels = Math.floor(cents / 5);   cents %= 5;
  const pennies = cents;

  updateOutputs({ dollars, quarters, dimes, nickels, pennies });

  calcBtn.disabled = true;
  newSaleBtn.style.display = "block";
  receivedInput.value = "";
});

newSaleBtn.addEventListener("click", () => {
  saleAmount = 0;
  totalTendered = 0;
  dueInput.value = "";
  receivedInput.value = "";
  calcBtn.disabled = false;
  newSaleBtn.style.display = "none";
  totalBox.textContent = "Change Due: $0.00";
  tenderedDisplay.style.display = "none";
  clearOutputs();
});
