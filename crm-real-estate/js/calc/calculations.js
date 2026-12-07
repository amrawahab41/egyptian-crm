// js/calc/calculations.js — pure functions
export const calc = {
  originalPrice(indoorArea, indoorPrice, outdoorArea, outdoorPrice, commercial=false) {
    const op = commercial ? indoorPrice * 0.35 : outdoorPrice;
    return round2((indoorArea||0)*(indoorPrice||0) + (outdoorArea||0)*op);
  },
  finalPrice(beforeDisc, discounts={}) {
    const d = (discounts.offer||0)+(discounts.cash||0)+(discounts.npv||0)+(discounts.exception||0);
    return round2((beforeDisc||0) - d);
  },
  bookingAmount(finalPrice, reservationPct) {
    return round2((finalPrice||0)*(reservationPct||0));
  },
  remainingResDown(resOrDownAmt, bookingAmt) {
    return round2((resOrDownAmt||0) - (bookingAmt||0));
  },
  installmentAmount(finalPrice, downPaymentAmt) {
    return round2((finalPrice||0) - (downPaymentAmt||0));
  },
  maintenanceAmount(originalPrice, maintenancePct) {
    return round2((originalPrice||0)*(maintenancePct||0));
  },
  latePenalty(amount, ratePerDay, days, cap) {
    const raw = (amount||0)*(ratePerDay||0)*Math.max(0, days||0);
    if (cap !== undefined && cap !== null) return round2(Math.min(raw, cap));
    return round2(raw);
  },
  refundNet(paid, penaltyPct, fees=0) {
    const penalty = (paid||0)*(penaltyPct||0);
    return round2((paid||0) - penalty - (fees||0));
  },
  brokerCommission(finalPrice, commissionPct) {
    return round2((finalPrice||0)*(commissionPct||0));
  },
  salesCommission(finalPrice, pct) { return round2((finalPrice||0)*(pct||0)); },
  clawback(commission, pct) { return round2((commission||0)*(pct||0)); },
  leadAgeDays(createdAt, now=new Date()) {
    const d = new Date(createdAt); if (isNaN(d)) return 0;
    return Math.floor((new Date(now)-d)/(1000*60*60*24));
  },
  slaStatus(ageDays, threshold) { return ageDays >= threshold ? 'breach' : (ageDays >= threshold*0.8 ? 'warning' : 'ok'); },
  bantScore(b,a,n,t) {
    // b,a,n,t each 0..25
    return (b||0)+(a||0)+(n||0)+(t||0);
  },
  bantQualified(score) { return score >= 70; },
  roiPayout(revenue, cost) { return round2((revenue||0)-(cost||0)); },
  assetPrice(indoorArea, indoorPrice, outdoorArea, outdoorPrice) {
    return this.originalPrice(indoorArea, indoorPrice, outdoorArea, outdoorPrice, false);
  },
  pctSum(parts) { return round2(parts.reduce((a,b)=>a+(b||0),0)); },
  // payment plan helpers
  intervalsCount(years, spacingMonths, monthsExtra=0) {
    const perYear = 12 / spacingMonths;
    return Math.round(years*perYear) + (monthsExtra?1:0);
  },
  autoInstallmentPct(totalPct, manualPct, remainingIntervals) {
    if (remainingIntervals <= 0) return 0;
    return round4((totalPct - manualPct) / remainingIntervals);
  },
};
function round2(n){ return Math.round((n+Number.EPSILON)*100)/100; }
function round4(n){ return Math.round((n+Number.EPSILON)*10000)/10000; }
export default calc;
