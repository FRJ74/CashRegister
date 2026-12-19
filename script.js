let price = 3.26;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100]
];

const cashInput = document.getElementById("cash");
const changeDue = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");
const clearBtn = document.getElementById("clear-btn");
const priceDisplay = document.getElementById("price-display");

// Denomination values in cents, highest to lowest
const UNITS = [
  ["ONE HUNDRED", 10000],
  ["TWENTY", 2000],
  ["TEN", 1000],
  ["FIVE", 500],
  ["ONE", 100],
  ["QUARTER", 25],
  ["DIME", 10],
  ["NICKEL", 5],
  ["PENNY", 1]
];

const toCents = (amount) => Math.round(amount * 100);
const formatMoney = (cents) => `$${parseFloat((cents / 100).toFixed(2))}`;

const calculateChange = (changeCents, drawer) => {
  const available = {};
  let totalCid = 0;
  drawer.forEach(([name, amount]) => {
    available[name] = toCents(amount);
    totalCid += available[name];
  });

  if (totalCid < changeCents) {
    return { status: "INSUFFICIENT_FUNDS", change: [] };
  }

  let remaining = changeCents;
  const change = [];

  for (const [name, unit] of UNITS) {
    const inDrawer = available[name] || 0;
    if (inDrawer === 0 || remaining < unit) continue;

    const units = Math.min(Math.floor(remaining / unit), Math.floor(inDrawer / unit));
    const amount = units * unit;
    if (amount > 0) {
      change.push([name, amount]);
      remaining -= amount;
    }
  }

  if (remaining !== 0) {
    return { status: "INSUFFICIENT_FUNDS", change: [] };
  }

  return {
    status: totalCid === changeCents ? "CLOSED" : "OPEN",
    change
  };
};

const checkout = () => {
  const cash = parseFloat(cashInput.value);
  const cashCents = toCents(cash);
  const priceCents = toCents(price);

  if (isNaN(cash) || cashCents < priceCents) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (cashCents === priceCents) {
    changeDue.textContent = "No change due - customer paid with exact cash";
    return;
  }

  const { status, change } = calculateChange(cashCents - priceCents, cid);

  if (status === "INSUFFICIENT_FUNDS") {
    changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  const parts = change.map(([name, cents]) => `${name}: ${formatMoney(cents)}`);
  changeDue.textContent = `Status: ${status} ${parts.join(" ")}`;
};

const clearRegister = () => {
  cashInput.value = "";
  changeDue.textContent = "";
  cashInput.focus();
};

priceDisplay.textContent = `$${price}`;
purchaseBtn.addEventListener("click", checkout);
clearBtn.addEventListener("click", clearRegister);
cashInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkout();
});