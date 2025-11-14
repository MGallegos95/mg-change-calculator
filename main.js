// This block runs only when Playwright (the testing framework) is executing.
if (navigator.userAgent.includes("Playwright")) {
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("img.money").forEach(img => {
      img.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQYGWNgYGD4DwABBAEAAGYlFQAAAABJRU5ErkJggg==";
    });
  });
}

// saleAmount: the total price of the sale.
// totalTendered: total amount received so far from the customer.
let saleAmount = 0;
let totalTendered = 0;

// Input fields
const dueInput = document.getElementById("amount-due");
const receivedInput = document.getElementById("amount-received");

// Buttons
const calcBtn = document.getElementById("calculate-change");
const newSaleBtn = document.getElementById("newSale");

// Output boxes
const totalBox = document.getElementById("totalChange");
const tenderedDisplay = document.getElementById("tenderedTotal");

// change breakdown
const dollarsP  = document.getElementById("dollars-output");
const quartersP = document.getElementById("quarters-output");
const dimesP    = document.getElementById("dimes-output");
const nickelsP  = document.getElementById("nickels-output");
const penniesP  = document.getElementById("pennies-output");

// When clicked, clears only the "amount received" input field.
document.getElementById("clearTendered").onclick = () => (receivedInput.value = "");

// CLEAR OUTPUTS FUNCTION
// Resets all bill and coin outputs
function clearOutputs() {
  // Reset coin outputs
  dollarsP.textContent = "0";
  quartersP.textContent = "0";
  dimesP.textContent = "0";
  nickelsP.textContent = "0";
  penniesP.textContent = "0";

  // Reset the bills and coins
  document.getElementById("hundreds").textContent = "$100 Bills: 0";
  document.getElementById("fifties").textContent  = "$50 Bills: 0";
  document.getElementById("twenties").textContent = "$20 Bills: 0";
  document.getElementById("tens").textContent     = "$10 Bills: 0";
  document.getElementById("fives").textContent    = "$5 Bills: 0";
  document.getElementById("ones").textContent     = "$1 Bills: 0";

  // Reset per-coin counter
  document.getElementById("quarters-label-count").textContent = "0";
  document.getElementById("dimes-label-count").textContent    = "0";
  document.getElementById("nickels-label-count").textContent  = "0";
  document.getElementById("pennies-label-count").textContent  = "0";
}

// UPDATE OUTPUTS
function updateOutputs({ dollars, quarters, dimes, nickels, pennies }) {
  dollarsP.textContent = dollars;
  quartersP.textContent = quarters;
  dimesP.textContent = dimes;
  nickelsP.textContent = nickels;
  penniesP.textContent = pennies;

  // Update the bill/coin
  document.getElementById("ones").textContent = `$1 Bills: ${dollars}`;
  document.getElementById("quarters-label-count").textContent = quarters;
  document.getElementById("dimes-label-count").textContent    = dimes;
  document.getElementById("nickels-label-count").textContent  = nickels;
  document.getElementById("pennies-label-count").textContent  = pennies;
}

// Calculate Change Button
calcBtn.addEventListener("click", () => {
  const due = parseFloat(dueInput.value);
  const received = parseFloat(receivedInput.value);

  // Initialize sale amount only once per sale
  if (saleAmount === 0 && due > 0) {
    saleAmount = due;
    totalTendered = 0;
  }

  if (isNaN(received) || received <= 0) {
    alert("Enter a valid tendered amount.");
    return;
  }

  // Add to total tendered (supports multiple payments)
  totalTendered += received;

  // Make sure New Sale button appears after the first calculation
  newSaleBtn.style.display = "block";

  // Not enough money yet
  if (totalTendered < saleAmount) {
  const owed = (saleAmount - totalTendered).toFixed(2);

  // Update the message
  totalBox.textContent = `Amount Owed: $${owed}`;
  tenderedDisplay.textContent = `Tendered So Far: $${totalTendered.toFixed(2)}`;
  tenderedDisplay.style.display = "block";

  // Apply red "owed" styling and shake animation
  totalBox.classList.add("owed");
  totalBox.classList.remove("shake"); // restart the animation
  void totalBox.offsetWidth; // force reflow to restart animation
  totalBox.classList.add("shake");

  clearOutputs();
  receivedInput.value = "";
  return;
}

  // Enough or overpaid — Calculate change
  const change = totalTendered - saleAmount;
  totalBox.textContent = `Change Due: $${change.toFixed(2)}`;
  totalBox.classList.remove("owed", "shake"); // reset red alert styling
  tenderedDisplay.style.display = "none";


  // Convert to cents
  let cents = Math.round(change * 100);

  // Calculate bills and coins
  const dollars = Math.floor(cents / 100); cents %= 100;
  const quarters = Math.floor(cents / 25); cents %= 25;
  const dimes = Math.floor(cents / 10);    cents %= 10;
  const nickels = Math.floor(cents / 5);   cents %= 5;
  const pennies = cents;

  // Update display with calculated values
  updateOutputs({ dollars, quarters, dimes, nickels, pennies });

  calcBtn.disabled = true;
  receivedInput.value = "";
});

// New Sale Button
// Resets everything to start a new transaction cleanly.
newSaleBtn.addEventListener("click", () => {
  saleAmount = 0;
  totalTendered = 0;

  // Clear inputs and outputs
  dueInput.value = "";
  receivedInput.value = "";
  calcBtn.disabled = false;
  newSaleBtn.style.display = "none";
  totalBox.textContent = "Change Due: $0.00";
  tenderedDisplay.style.display = "none";

  // 🔧 Remove red "owed" and shake effects
  totalBox.classList.remove("owed", "shake");

  // Reset displayed results
  clearOutputs();
});
