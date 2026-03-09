function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}

function getValue(id) {
  return Number(document.getElementById(id).value) || 0;
}

function calculateProject() {
  const interestRate = getValue("interestRate");
  const lotCost = getValue("lotCost");
  const constructionCost = getValue("constructionCost");
  const salePrice = getValue("salePrice");
  const permits = getValue("permits");
  const marketing = getValue("marketing");
  const contingency = getValue("contingency");
  const months = getValue("months");

  const lotQuantity = 2;
  const houseQuantity = 2;

  const totalLots = lotCost * lotQuantity;
  const totalConstruction = constructionCost * houseQuantity;
  const totalInvestment =
    totalLots +
    totalConstruction +
    permits +
    marketing +
    contingency;

  const totalRevenue = salePrice * houseQuantity;

  const monthlyRate = interestRate / 100 / 12;

  // Modelo simple de desembolsos inspirado en el flujo del proyecto:
  // 1) lotes al inicio
  // 2) costos blandos al mes 1
  // 3) obra distribuida en 5 tractos
  const softCosts = permits + marketing + contingency;
  const constructionPart1 = totalConstruction * 0.22;
  const constructionPart2 = totalConstruction * 0.30;
  const constructionPart3 = totalConstruction * 0.24;
  const constructionPart4 = totalConstruction * 0.16;
  const constructionPart5 = totalConstruction * 0.08;

  const disbursements = [
    { amount: totalLots, monthIssued: 0 },
    { amount: softCosts, monthIssued: 1 },
    { amount: constructionPart1, monthIssued: 2 },
    { amount: constructionPart2, monthIssued: 3 },
    { amount: constructionPart3, monthIssued: 4 },
    { amount: constructionPart4, monthIssued: 5 },
    { amount: constructionPart5, monthIssued: 6 }
  ];

  let estimatedInterest = 0;

  disbursements.forEach((item) => {
    const monthsOutstanding = Math.max(months - item.monthIssued, 0);
    estimatedInterest += item.amount * monthlyRate * monthsOutstanding;
  });

  const totalCost = totalInvestment + estimatedInterest;
  const estimatedProfit = totalRevenue - totalCost;
  const estimatedReturn =
    totalInvestment > 0 ? (estimatedProfit / totalInvestment) * 100 : 0;

  document.getElementById("totalInvestment").textContent =
    formatCurrency(totalInvestment);

  document.getElementById("totalRevenue").textContent =
    formatCurrency(totalRevenue);

  document.getElementById("estimatedInterest").textContent =
    formatCurrency(estimatedInterest);

  document.getElementById("totalCost").textContent =
    formatCurrency(totalCost);

  document.getElementById("estimatedProfit").textContent =
    formatCurrency(estimatedProfit);

  document.getElementById("estimatedReturn").textContent =
    formatPercent(estimatedReturn);
}

document.getElementById("calculateBtn").addEventListener("click", calculateProject);

window.addEventListener("DOMContentLoaded", () => {
  calculateProject();
});