// Week 4 challenge: the monthly bill calculator (solution).

export function calculateBill(plan, minutes, sms, dataGB) {
  // ---------- your code starts here ----------

  let baseFee;
  let freeMinutes;
  let freeSms;
  let freeData;

  switch (plan) {
    case "basic":
      baseFee = 2;
      freeMinutes = 0;
      freeSms = 0;
      freeData = 0;
      break;
    case "plus":
      baseFee = 5;
      freeMinutes = 100;
      freeSms = 50;
      freeData = 1;
      break;
    case "pro":
      baseFee = 10;
      freeMinutes = 300;
      freeSms = Infinity; // unlimited
      freeData = 5;
      break;
    default:
      return "Invalid plan";
  }

  // Minutes: first 100 extra minutes at $0.05, any more at $0.03
  const extraMinutes = Math.max(minutes - freeMinutes, 0);
  let minutesCost;
  if (extraMinutes <= 100) {
    minutesCost = extraMinutes * 0.05;
  } else {
    minutesCost = 100 * 0.05 + (extraMinutes - 100) * 0.03;
  }

  // SMS: $0.02 each over the allowance
  const extraSms = Math.max(sms - freeSms, 0);
  const smsCost = extraSms * 0.02;

  // Data: $1.50 per GB over the allowance, part of a GB counts as a whole GB
  const extraData = Math.ceil(Math.max(dataGB - freeData, 0));
  const dataCost = extraData * 1.5;

  let total = baseFee + minutesCost + smsCost + dataCost;

  // 10% off bills over $20
  if (total > 20) {
    total = total * 0.9;
  }

  // Round to cents
  total = Math.round(total * 100) / 100;

  return total;

  // ---------- your code ends here ----------
}
