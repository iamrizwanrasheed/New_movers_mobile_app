import { Toast } from "native-base";

/**
 * Function to calculate move cost considering the exceptions of when to use the 
 * estimation, travel time, etc.
 * TODO - Calculate stop - start time inside this function
 * @param {string} moveCostType - Hourly | Flat
 * @param {number} hourlyRate - Hourly rate or Flat amount if moveCostType is Flat
 * @param {number} startStopDiffTime - Difference between stop and start time in decimal
 * @param {string} travelTime - The travel time in hh:mm format
 * @param {string} breakTime - The break time in hh:mm format
 * @param {string} timeStop - The timeStop time in hh:mm format
 * @param {string} estimationTime - The estimation time in hh:mm format
 * 
 * @returns {number} - The total move cost in decimal
 */
const calculateMoveCost = (
  moveCostType,
  hourlyRate,
  startStopDiffTime,
  travelTime,
  breakTime,
  timeStop,
  estimationTime,
) => {
  const breakTimeHours = breakTime.split(':')[0];
  const breakTimeMinutes = (breakTime.split(':')[1] * 100) / 60;
  breakTime = parseFloat(`${breakTimeHours}.${breakTimeMinutes}`);

  const travelTimeHours = travelTime.split(':')[0];
  const travelTimeMinutes = (travelTime.split(':')[1] * 100) / 60;
  travelTime = parseFloat(`${travelTimeHours}.${travelTimeMinutes}`);

  const estimationTimeHours = estimationTime.split(':')[0];
  const estimationTimeMinutes = (estimationTime.split(':')[1] * 100) / 60;
  estimationTime = parseFloat(`${estimationTimeHours}.${estimationTimeMinutes}`);

  let moveCost = 0.0;
  if (timeStop && (moveCostType == "Hourly" || moveCostType == '')) {
    moveCost = (parseFloat(startStopDiffTime || 0) - parseFloat(breakTime || 0) + parseFloat(travelTime || 0)) * parseFloat(hourlyRate || 0.0)
  } else if (timeStop && moveCostType == "Flat") {
    moveCost = parseFloat(hourlyRate || 0.0);
  } else {
    if (moveCostType == "Flat") {
      moveCost = parseFloat(hourlyRate || 0.00);
    } else {
      moveCost = (parseFloat(estimationTime || 0.00) + parseFloat(travelTime || 0) - parseFloat(breakTime || 0)) * parseFloat(hourlyRate || 0.0)
    }
  }
  moveCost = Math.round(moveCost * 100) / 100
  return moveCost.toFixed(2)
};

/**
 * Function to calculate discounts based on moveCost
 * @param {boolean} discount1Selected 
 * @param {number} discount1Amount 
 * @param {string} discount1Type 
 * @param {number} moveCost 
 */
export const calculateDiscount = (discountSelected, discountAmount, discountType, moveCost, totalHours) => {
  let discount = 0.0
  if (discountSelected) {
    if (discountType == 'Flat') {
      discount = parseFloat(discountAmount || 0.0)
    } else if (discountType == 'Hourly') {
      discount = parseFloat(discountAmount || 0.0) * parseFloat(totalHours || 0)
    } else if (discountType == 'Percent') {
      discount = (parseFloat(discountAmount || 0.0) / 100) * parseFloat(moveCost || 0.0)
    }
  }
  return discount.toFixed(2)
}

/**
 * Function to calculate Fuel Cost
 * @param {boolean} fuelSelected 
 * @param {number} fuelAmount 
 * @param {string} fuelType 
 * @param {number} moveCost 
 * @param {number} kilometers 
 */
export const calculateFuelCost = (fuelSelected, fuelAmount, fuelType, moveCost, kilometers) => {
  let fuelCost = 0.0;
  if (fuelSelected) {
    if (fuelType == 'Fixed') {
      fuelCost = parseFloat(fuelAmount || 0.0)
    } else if (fuelType == '$/Km') {
      fuelCost = parseFloat(fuelAmount || 0.0) * parseFloat(kilometers || 0)
    } else if (fuelType == '% of Move Cost') {
      fuelCost = (parseFloat(fuelAmount || 0.0) / 100) * parseFloat(moveCost || 0.0)
    }
  }
  return fuelCost.toFixed(2)
}

/**
 * Function to calculate Insurance Cost
 * @param {boolean} insuranceSelected 
 * @param {number} insuranceAmount 
 * @param {string} insuranceType 
 * @param {number} moveCost 
 * @param {number} valuation 
 */
export const calculateInsuranceCost = (insuranceSelected, insuranceAmount, insuranceType, moveCost, valuation) => {
  let insuranceCost = 0.0;
  if (insuranceSelected) {
    if (insuranceType == 'Rate/K') {
      insuranceCost = parseFloat(insuranceAmount || 0.0) * parseFloat(valuation || 0.0)
    } else if (insuranceType == '% of Move Cost') {
      insuranceCost = (parseFloat(insuranceAmount || 0.0) / 100) * parseFloat(moveCost || 0.0)
    } else if (insuranceType == '¢60/lb') {
      insuranceCost = 0.0
    } else {
      insuranceCost = parseFloat(insuranceAmount || 0.0)
    }
  }
  return insuranceCost.toFixed(2)
}

/**
 * Function to calculate Balance Due
 * @param {number} totalCost 
 * @param {number} deposit 
 * @param {number} payment 
 */
export const calculateBalanceDue = (totalCost, deposit, payment) => {
  let balanceDue = parseFloat(totalCost || 0.0) - parseFloat(deposit || 0.0) - parseFloat(payment || 0.0)
  return balanceDue.toFixed(2)
}

/**
 * Get total hours break, start, stop, travel
 */
export const getTotalHours = (breakTime, travelTime, estimationTime, timeDiff, timeStop) => {
  const breakTimeHours = breakTime.split(':')[0];
  const breakTimeMinutes = (breakTime.split(':')[1] * 100) / 60;
  breakTime = parseFloat(`${breakTimeHours}.${breakTimeMinutes}`);

  const travelTimeHours = travelTime.split(':')[0];
  const travelTimeMinutes = (travelTime.split(':')[1] * 100) / 60;
  travelTime = parseFloat(`${travelTimeHours}.${travelTimeMinutes}`);

  const estimationTimeHours = estimationTime.split(':')[0];
  const estimationTimeMinutes = (estimationTime.split(':')[1] * 100) / 60;
  estimationTime = parseFloat(`${estimationTimeHours}.${estimationTimeMinutes}`);

  totalHours = timeStop ? (timeDiff - breakTime + travelTime) : (estimationTime + travelTime);
  if (totalHours < 0.0) {
    Toast.show({
      text: "The total hours is negative.",
      duration: 5000,
      type: "error"
    })
    totalHours = 0.0
  }
  return totalHours;
};

/**
 * Return for over 24 hours if the time is greater than 24 hours
 * @param {*} moveTime
 */
export const isGreaterThan24Hours = (moveTime) => {
  const now = new Date();
  const mtime = new Date(moveTime);
  const diff = (now - mtime) / 1000 / 60 / 60;
  if (diff >= 24) {
    return 'for over 24 hours';
  }
  return '';
};

/**
 * Return total cost calculation
 */
export const getTotalCost = (newTotalCost, oldMoveCost, newMoveCost) => {
  newTotalCost = newTotalCost
    - parseFloat(oldMoveCost || 0)
    + parseFloat(newMoveCost || 0);
  return newTotalCost;
};

/**
 * Return balance cost calculation
 */
export const getBalanceDue = (balanceDue, oldTotalCost, newTotalCost) => {
  newBalanceDue = parseFloat(balanceDue || 0)
    - parseFloat(oldTotalCost || 0)
    + parseFloat(newTotalCost || 0);
  return newBalanceDue;
};

/**
 * Recalculate all costs and return =>
 * @param {*} oldMoveCost
 * @param {*} moveCostType
 * @param {*} oldTotalCost
 * @param {*} oldBalanceDue
 * @param {*} timeBreak
 * @param {*} travel
 * @param {*} timeDiff
 * @param {*} moveCostHourlyRate
 * @param {*} discount1Selected
 * @param {*} discount1Amount
 * @param {*} discount1Type
 * @param {*} discount1
 * @param {*} discount2Selected
 * @param {*} discount2Amount
 * @param {*} discount2Type
 * @param {*} discount2
 * @param {*} discount3Selected
 * @param {*} discount3Amount
 * @param {*} discount3Type
 * @param {*} discount3
 */
export const recalculateAllCosts = (
  moveCostType,
  timeStop,
  timeBreak,
  travel,
  timeDiff,
  estimationTime,
  moveCostHourlyRate,
  discount1Selected,
  discount1Amount,
  discount1Type,
  discount2Selected,
  discount2Amount,
  discount2Type,
  discount3Selected,
  discount3Amount,
  discount3Type,
  fuelSelected,
  fuelAmount,
  fuelType,
  fuelKilometers,
  insuranceSelected,
  insuranceType,
  insuranceAmount,
  insuranceValuation,
  packingSuppliesSelected,
  packingSuppliesAmount,
  otherCostSelected,
  otherCostAmount,
  surchargeSelected,
  surchargeAmount,
  ferriesSelected,
  ferriesAmount,
  tipSelected,
  tipAmount,
  deposit,
  payment,
  taxes,
  pstChecked,
  gstHstChecked,
  stopLocationList,
) => {
  // Move cost calculation
  let moveCost = calculateMoveCost(moveCostType, moveCostHourlyRate, timeDiff, travel, timeBreak, timeStop, estimationTime)
  console.log(`Move cost: ${moveCost}`)

  // Get total hours considering timeBreak, travel and to calculate discount if discount type is percent
  let totalHours = getTotalHours(timeBreak, travel, estimationTime, timeDiff, timeStop);
  console.log(`Total hours: ${totalHours}`)

  // Discount 1 cost calculation
  let discount1Cost = calculateDiscount(discount1Selected, discount1Amount, discount1Type, moveCost, totalHours)
  console.log(`Discount 1: ${discount1Cost}`)

  // Discount 1 cost calculation
  let discount2Cost = calculateDiscount(discount2Selected, discount2Amount, discount2Type, moveCost, totalHours)
  console.log(`Discount 2: ${discount2Cost}`)

  // Discount 1 cost calculation
  let discount3Cost = calculateDiscount(discount3Selected, discount3Amount, discount3Type, moveCost, totalHours)
  console.log(`Discount 3: ${discount3Cost}`)

  // Fuel cost calculation
  let fuelCost = calculateFuelCost(fuelSelected, fuelAmount, fuelType, moveCost, fuelKilometers)
  console.log(`Fuel cost: ${fuelCost}`)

  // Insurance cost calculation
  let insuranceCost = calculateInsuranceCost(insuranceSelected, insuranceAmount, insuranceType, moveCost, insuranceValuation)
  console.log(`Insurance cost: ${insuranceCost}`)

  let packingSuppliesCost = packingSuppliesSelected ? parseFloat(packingSuppliesAmount || 0.0) : 0.0
  console.log(`Packing cost: ${packingSuppliesCost}`)

  let otherCostCost = otherCostSelected ? parseFloat(otherCostAmount || 0.0) : 0.0
  console.log(`Other cost: ${otherCostCost}`)

  let surchargeCost = surchargeSelected ? parseFloat(surchargeAmount || 0.0) : 0.0
  console.log(`Surcharge cost: ${surchargeCost}`)

  let ferriesCost = ferriesSelected ? parseFloat(ferriesAmount || 0.0) : 0.0
  console.log(`Ferries cost: ${ferriesCost}`)

  let tipCost = tipSelected ? parseFloat(tipAmount || 0.0) : 0.0
  console.log(`Tip cost: ${tipCost}`)

  console.log(`Stop location list: `)
  console.log(stopLocationList)

  let totalCost = parseFloat(moveCost || 0.0) -
    parseFloat(discount1Cost || 0.0) -
    parseFloat(discount2Cost || 0.0) -
    parseFloat(discount3Cost || 0.0) +
    parseFloat(fuelCost || 0.0) +
    parseFloat(insuranceCost || 0.0) +
    parseFloat(packingSuppliesCost || 0.0) +
    parseFloat(otherCostCost || 0.0) +
    parseFloat(surchargeCost || 0.0) +
    parseFloat(ferriesCost || 0.0) +
    parseFloat(tipCost || 0.0)

  console.log(`Total cost: ${totalCost}`)

  // Calculate taxes without tip cost
  let stopLocationListLength = stopLocationList.length
  let lastStopLocationProvince = stopLocationListLength > 0 ? stopLocationList[stopLocationListLength - 1]['province'] : '';
  let taxesCost = calculateTaxes(pstChecked, gstHstChecked, taxes, lastStopLocationProvince, packingSuppliesAmount, parseFloat(totalCost) - parseFloat(tipCost))
  totalCost = parseFloat(totalCost || 0.0) + parseFloat(taxesCost['taxCost'] || 0.0)
  console.log(`Total cost with taxes: ${totalCost}`)
  console.log(`Taxes cost: ${taxesCost['taxCost']}`)
  console.log(`Taxes PST cost: ${taxesCost['pstTax']}`)
  console.log(`Taxes HST cost: ${taxesCost['hstTax']}`)

  let balanceDue = calculateBalanceDue(totalCost, deposit, payment)
  console.log(`Balance due: ${balanceDue}`)

  return {
    'newMoveCost': moveCost,
    'newTotalCost': totalCost,
    'newBalanceDue': balanceDue,
    'newDiscount1Cost': discount1Cost,
    'newDiscount2Cost': discount2Cost,
    'newDiscount3Cost': discount3Cost,
    'newFuelCost': fuelCost,
    'newInsuranceCost': insuranceCost,
    'newTotalCost': totalCost,
    'hstTax': taxesCost['hstTax'],
    'pstTax': taxesCost['pstTax'],
    'newBalanceDue': balanceDue,
  }
};

export const calculateTotalCost = (money, move) => {
  let totalCost = 0;
  if (money.move_cost && money.move_cost != '') {
    totalCost += parseFloat(money.move_cost.move_cost || 0);
  }
  if (move.discount_selected) {
    totalCost -= parseFloat(
      money.discount.discount && money.discount.discount != ''
        ? money.discount.discount
        : 0,
    );
  }
  if (move.discount2_selected) {
    totalCost -= parseFloat(
      money.discount.discount2 && money.discount.discount2 != ''
        ? money.discount.discount2
        : 0,
    );
  }
  if (move.discount3_selected) {
    totalCost -= parseFloat(
      money.discount.discount3 && money.discount.discount3 != ''
        ? money.discount.discount3
        : 0,
    );
  }
  if (
    move.packing_selected
    && money.packing_supplies.total_packing
    && money.packing_supplies.total_packing != ''
  ) {
    totalCost += parseFloat(money.packing_supplies.total_packing);
  }
  if (
    move.other_cost_selected
    && money.other_cost.other_cost
    && money.other_cost.other_cost != ''
  ) {
    totalCost += parseFloat(money.other_cost.other_cost);
  }
  if (
    move.surchage_selected
    && money.surcharge.surcharge
    && money.surcharge.surcharge != ''
  ) {
    totalCost += parseFloat(money.surcharge.surcharge);
  }
  if (
    move.tip_selected
    && money.tip.amount
    && money.tip.amount != ''
  ) {
    totalCost += parseFloat(money.tip.amount);
  }
  if (
    move.fuel_cost_selected
    && money.fuel.fuel_cost
    && money.fuel.fuel_cost != ''
  ) {
    totalCost += parseFloat(money.fuel.fuel_cost);
  }

  if (
    move.insurance_selected
    && money.insurance.insurance_cost
    && money.insurance.insurance_cost != ''
  ) {
    totalCost += parseFloat(money.insurance.insurance_cost);
  }
  if (
    move.ferries_selected
    && money.ferries.ferry_cost
    && money.ferries.ferry_cost != ''
  ) {
    totalCost += parseFloat(money.ferries.ferry_cost);
  }
  return totalCost;
};

/**
 * Function to calculate taxes based on last stop location provided
 * @param {*} taxes 
 * @param {*} whereProvince 
 * @param {*} totalPacking 
 * @param {*} totalCost 
 */
export const calculateTaxes = (pstChecked, gstHstChecked, taxes, whereProvince, totalPacking, totalCost) => {
  console.log(`pstChecked: ${pstChecked}`);
  console.log(`gstHstChecked: ${gstHstChecked}`);
  console.log(taxes);
  console.log(whereProvince);
  console.log(`Total packing: ${totalPacking}`);
  console.log(`Total cost: ${totalCost}`);
  let taxCost = 0.0;
  let gstTaxAmount = 0.0;
  let pstTaxAmount = 0.0;

  taxes.forEach((province) => {
    if (whereProvince === province.description) {
      const gstHstPercent = province.gst_hst_percent ? province.gst_hst_percent : 0;
      const pstPercent = province.pst_percent ? province.pst_percent : 0;
      console.log("true")
      if (gstHstChecked) {
        gstTaxAmount = ((totalCost * gstHstPercent) / 100);
        console.log(`GstTaxAmount: ${gstTaxAmount}`)
      }

      if (pstChecked) {
        totalPacking = (totalPacking || 0);
        pstTaxAmount = ((totalPacking * pstPercent) / 100);
        console.log(`PstTaxAmount: ${pstTaxAmount}`)
      }

      taxCost = parseFloat(gstTaxAmount || 0) + parseFloat(pstTaxAmount || 0)
      console.log(`Tax Cost: ${taxCost}`)
    }
  });
  return {
    'taxCost': taxCost,
    'pstTax': pstTaxAmount,
    'hstTax': gstTaxAmount
  };
};