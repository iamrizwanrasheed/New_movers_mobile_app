import { Toast } from "native-base";
/**
 * Costs recalculation
 */
export const recalculateMoveCost = (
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

  const estimationTimeHours = estimationTime.split(':')[0];
  const estimationTimeMinutes = (estimationTime.split(':')[1] * 100) / 60;
  travelTime = parseFloat(`${travelTimeHours}.${travelTimeMinutes}`);
  estimationTime = timeStop
    ? 0
    : parseFloat(`${estimationTimeHours}.${estimationTimeMinutes}`);
  console.log('travel time', travelTime);
  console.log('break time', breakTime);
  console.log('estimation time', estimationTime);
  return (
    Math.round(
      hourlyRate
      * (startStopDiffTime - breakTime + travelTime + estimationTime)
      * 100,
    ) / 100
  );
};

/**
 * Get total hours break, start, stop, travel
 */
export const getTotalHours = (timeBreak, travel, timeDiff) => {
  const breakTimeHours = timeBreak.split(':')[0];
  const breakTimeMinutes = (timeBreak.split(':')[1] * 100) / 60;
  const breakTime = parseFloat(`${breakTimeHours}.${breakTimeMinutes}`);

  const travelTimeHours = travel.split(':')[0];
  const travelTimeMinutes = (travel.split(':')[1] * 100) / 60;
  const travelTime = parseFloat(`${travelTimeHours}.${travelTimeMinutes}`);

  totalHours = timeDiff - breakTime + travelTime;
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
 *   newMoveCost,
 *   newTotalCost,
 *   newBalanceDue,
 *   newDiscount1Cost,
 *   newDiscount2Cost,
 *   newDiscount3Cost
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
  oldMoveCost,
  moveCostType,
  oldTotalCost,
  oldBalanceDue,
  timeStop,
  timeBreak,
  travel,
  timeDiff,
  estimationTime,
  moveCostHourlyRate,
  discount1Selected,
  discount1Amount,
  discount1Type,
  discount1,
  discount2Selected,
  discount2Amount,
  discount2Type,
  discount2,
  discount3Selected,
  discount3Amount,
  discount3Type,
  discount3,
  fuelCost,
  fuelType,
  fuelAmount,
  insuranceCost,
  insuranceType,
  insuranceAmount,
  oldTaxes
) => {
  let newMoveCost;
  let newTotalCost;
  let newBalanceDue;
  let totalHours;
  let newDiscount1Cost;
  let newDiscount2Cost;
  let newDiscount3Cost;
  let newFuelCost;
  let newInsuranceCost;

  newMoveCost = oldMoveCost || 0.0;
  console.log('OLD MOVE COST', oldMoveCost);
  console.log('NEW MOVE COST', newMoveCost);
  console.log('MOVE COST HOURLY', moveCostHourlyRate);
  console.log('time diff', timeDiff);
  console.log('time break', timeBreak);
  if (moveCostType && moveCostType === 'Hourly' || moveCostType === '') {
    newMoveCost = recalculateMoveCost(
      moveCostHourlyRate,
      timeDiff,
      travel,
      timeBreak,
      timeStop,
      estimationTime,
    ).toFixed(2);
    console.log('NEW MOVE COST', newMoveCost);
  }

  newTotalCost = parseFloat(oldTotalCost || 0) - parseFloat(oldTaxes || 0);
  console.log('NEW MOVE COST', newMoveCost);

  // Get total hours considering timeBreak, travel and to calculate discount if discount type is percent
  totalHours = getTotalHours(timeBreak, travel, timeDiff);
  newMoveCost = totalHours == 0 ? 0.0 : newMoveCost
  console.log("Total hours", totalHours)

  // Discount 1 cost recalculation
  console.log('TOTAL COST', newTotalCost);
  newDiscount1Cost = discount1 || 0.0;
  if (discount1Selected && discount1Amount != '' && discount1Type === 'Percent') {
    newDiscount1Cost = (
      (parseFloat(discount1Amount || 0) * parseFloat(newMoveCost || 0))
      / 100
    ).toFixed(2);
    newTotalCost = parseFloat(newTotalCost || 0) + parseFloat(discount1 || 0) - parseFloat(newDiscount1Cost || 0);
  }

  if (
    discount1Selected
    && discount1Amount != ''
    && discount1Type === 'Hourly'
  ) {
    newDiscount1Cost = (totalHours * parseFloat(discount1Amount || 0)).toFixed(2);
    newTotalCost = parseFloat(newTotalCost || 0) + parseFloat(discount1 || 0) - parseFloat(newDiscount1Cost || 0);
  }

  console.log("newdiscount1Cost", newDiscount1Cost)
  console.log('NEW MOVE COST', newMoveCost);


  // Discount 2 cost recalculation
  console.log('TOTAL COST', newTotalCost);
  newDiscount2Cost = discount2 || 0.0;
  if (
    discount2Selected
    && discount2Amount != ''
    && discount2Type === 'Percent'
  ) {
    newDiscount2Cost = (
      (parseFloat(discount2Amount || 0) * newMoveCost)
      / 100
    ).toFixed(2);

    newTotalCost = parseFloat(newTotalCost || 0) + parseFloat(discount2 || 0) - parseFloat(newDiscount2Cost || 0);
  }

  if (
    discount2Selected
    && discount2Amount != ''
    && discount2Type === 'Hourly'
  ) {
    newDiscount2Cost = (totalHours * parseFloat(discount2Amount || 0)).toFixed(2);

    newTotalCost = parseFloat(newTotalCost || 0) + parseFloat(discount2 || 0) - parseFloat(newDiscount2Cost || 0);
  }

  console.log("newdiscount2Cost", newDiscount2Cost)
  console.log('NEW MOVE COST', newMoveCost);

  // Discount 3 cost recalculation
  console.log('TOTAL COST', newTotalCost);
  newDiscount3Cost = discount3 || 0.0;
  if (
    discount3Selected
    && discount3Amount != ''
    && discount3Type === 'Percent'
  ) {
    newDiscount3Cost = (
      (parseFloat(discount3Amount || 0) * newMoveCost)
      / 100
    ).toFixed(2);

    newTotalCost = parseFloat(newTotalCost || 0) + parseFloat(discount3 || 0) - parseFloat(newDiscount3Cost || 0);
  }

  if (
    discount3Selected
    && discount3Amount != ''
    && discount3Type === 'Hourly'
  ) {
    newDiscount3Cost = (totalHours * parseFloat(discount3Amount || 0)).toFixed(2);

    newTotalCost = parseFloat(newTotalCost || 0) + parseFloat(discount3 || 0) - parseFloat(newDiscount3Cost || 0);
  }
  console.log('TOTAL COST', newTotalCost);

  console.log("newdiscount3Cost", newDiscount3Cost)
  console.log('NEW MOVE COST', newMoveCost);

  // Fuel cost recalculation
  newFuelCost = parseFloat(fuelCost || 0);
  console.log("NEW FUEL COST", newFuelCost)
  if (fuelType === '% of Move Cost') {
    newFuelCost = ((parseFloat(fuelAmount || 0) * parseFloat(newMoveCost || 0)) / 100).toFixed(2);
    newTotalCost = parseFloat(newTotalCost || 0) - parseFloat(fuelCost || 0) + parseFloat(newFuelCost || 0);
  }

  console.log('TOTAL COST', newTotalCost);

  // Insurance cost recalculation
  newInsuranceCost = parseFloat(insuranceCost || 0);
  if (insuranceType === '% of Move Cost') {
    newInsuranceCost = (
      (parseFloat(insuranceAmount || 0) * parseFloat(newMoveCost || 0))
      / 100
    ).toFixed(2);
    newTotalCost = parseFloat(newTotalCost || 0) - parseFloat(insuranceCost || 0) + parseFloat(newInsuranceCost || 0);
  }

  console.log('TOTAL COST', newTotalCost);

  // Total cost recalculation
  newTotalCost = getTotalCost(newTotalCost, oldMoveCost, newMoveCost).toFixed(
    2,
  );

  console.log('TOTAL COST', newTotalCost);

  // Balance due cost recalculation
  newBalanceDue = getBalanceDue(
    oldBalanceDue,
    oldTotalCost,
    newTotalCost,
  ).toFixed(2);
  return {
    newMoveCost,
    newTotalCost,
    newBalanceDue,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
  };
};

export const calculateTotalCost = (money, move) => {
  let totalCost = 0;
  if (money.move_cost && money.move_cost != '') {
    totalCost += parseFloat(money.move_cost.move_cost || 0);
  }
  console.log('move cost: ', money.move_cost.move_cost);
  console.log('total cost after move cost: ', totalCost);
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

export const calculateTaxes = (taxes, where, move, totalPacking, totalCost) => {
  let taxCost = 0;
  let pstTax = 0;
  let hstTax = 0;
  taxes.forEach((province) => {
    let locationToLength = where.location_to.length
    const whereProvince = where.location_to.length > 0 && where.location_to[locationToLength - 1].province;
    console.log("WHERE PROVINCE", whereProvince)
    if (whereProvince == province.description) {
      const taxType = province.tax_type;
      const gstHstPercent = province.gst_hst_percent != '' ? province.gst_hst_percent : 0;
      const pstPercent = province.pst_percent != '' ? province.pst_percent : 0;
      console.log("Tax type", taxType)
      console.log("GstHstPercent", gstHstPercent)
      console.log("pstPErcent", pstPercent)
      console.log("TOTAL PACKING", totalPacking)
      // If PST calculate percentage by packing supplies
      if (
        (taxType == 'PST' || taxType == 'GST + PST')
        && move.packing_selected
      ) {
        pstTax = (totalPacking * pstPercent) / 100;
      }
      console.log("Pst cost", taxCost)

      // If these types then incremnet the taxtCost with these values
      if (taxType == 'GST' || taxType == 'GST + PST' || taxType == 'HST') {
        hstTax = (totalCost * gstHstPercent) / 100;
      }
      taxCost = pstTax + hstTax
      console.log("Hst cost", hstTax)
      console.log("tax ost", taxCost)
    }
  });
  return { taxCost, pstTax, hstTax };
};
