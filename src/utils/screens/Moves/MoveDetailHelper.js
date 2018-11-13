/**
 * Costs recalculation
 */
export const recalculateMoveCost = (
  hourlyRate,
  startStopDiffTime,
  travelTime,
  breakTime
) => {
  let breakTimeHours = breakTime.split(":")[0];
  let breakTimeMinutes = (breakTime.split(":")[1] * 100) / 60;
  breakTime = parseFloat(breakTimeHours + "." + breakTimeMinutes);

  let travelTimeHours = travelTime.split(":")[0];
  let travelTimeMinutes = (travelTime.split(":")[1] * 100) / 60;
  travelTime = parseFloat(travelTimeHours + "." + travelTimeMinutes);
  return (
    Math.round(
      hourlyRate * (startStopDiffTime - breakTime + travelTime) * 100
    ) / 100
  );
};

/**
 * Get total hours break, start, stop, travel
 */
export const getTotalHours = (timeBreak, travel, timeDiff) => {
  let breakTimeHours = timeBreak.split(":")[0];
  let breakTimeMinutes = (timeBreak.split(":")[1] * 100) / 60;
  let breakTime = parseFloat(breakTimeHours + "." + breakTimeMinutes);

  let travelTimeHours = travel.split(":")[0];
  let travelTimeMinutes = (travel.split(":")[1] * 100) / 60;
  let travelTime = parseFloat(travelTimeHours + "." + travelTimeMinutes);

  totalHours = timeDiff - breakTime + travelTime;
  return totalHours;
};

/**
 * Return for over 24 hours if the time is greater than 24 hours
 * @param {*} moveTime
 */
export const isGreaterThan24Hours = moveTime => {
  let now = new Date();
  let mtime = new Date(moveTime);
  let diff = (now - mtime) / 100 / 60 / 60;
  if (diff >= 24) {
    return "for over 24 hours";
  }
  return "";
};

/**
 * Return total cost calculation
 */
export const getTotalCost = (newTotalCost, oldMoveCost, newMoveCost) => {
  newTotalCost =
    newTotalCost -
    parseFloat(oldMoveCost ? oldMoveCost : 0) +
    parseFloat(newMoveCost);
  return newTotalCost;
};

/**
 * Return balance cost calculation
 */
export const getBalanceDue = (balanceDue, oldTotalCost, newTotalCost) => {
  newBalanceDue =
    parseFloat(balanceDue) -
    parseFloat(oldTotalCost) +
    parseFloat(newTotalCost);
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
  timeBreak,
  travel,
  timeDiff,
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
  insuranceAmount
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

  newMoveCost = oldMoveCost;
  if (moveCostType && moveCostType === "Hourly") {
    newMoveCost = recalculateMoveCost(
      moveCostHourlyRate,
      timeDiff,
      travel,
      timeBreak
    );
  }

  newTotalCost = parseFloat(oldTotalCost);

  //Get total hours considering timeBreak, travel and to calculate discount if discount type is percent
  totalHours = getTotalHours(timeBreak, travel, timeDiff);

  // Discount 1 cost recalculation
  newDiscount1Cost = discount1 || 0.0;
  if (discount1Selected && discount1Type === "Percent") {
    newDiscount1Cost = (
      (parseFloat(discount1Amount) * newMoveCost) /
      100
    ).toFixed(2);
    newTotalCost = newTotalCost + parseFloat(discount1) - newDiscount1Cost;
  }

  if (
    discount1Selected &&
    discount1Amount != "" &&
    discount1Type === "Hourly"
  ) {
    newDiscount1Cost = (totalHours * parseFloat(discount1Amount)).toFixed(2);
    newTotalCost = newTotalCost + parseFloat(discount1) - newDiscount1Cost;
  }

  //Discount 2 cost recalculation
  newDiscount2Cost = discount2 || 0.0;
  if (
    discount2Selected &&
    discount2Amount != "" &&
    discount2Type === "Percent"
  ) {
    newDiscount2Cost = (
      (parseFloat(discount2Amount) * newMoveCost) /
      100
    ).toFixed(2);

    newTotalCost = newTotalCost + parseFloat(discount2) - newDiscount2Cost;
  }

  if (
    discount2Selected &&
    discount2Amount != "" &&
    discount2Type === "Hourly"
  ) {
    newDiscount2Cost = (totalHours * parseFloat(discount2Amount)).toFixed(2);

    newTotalCost = newTotalCost + parseFloat(discount2) - newDiscount2Cost;
  }

  //Discount 3 cost recalculation
  newDiscount3Cost = discount3 || 0.0;
  if (
    discount3Selected &&
    discount3Amount != "" &&
    discount3Type === "Percent"
  ) {
    newDiscount3Cost = (
      (parseFloat(discount3Amount) * newMoveCost) /
      100
    ).toFixed(2);

    newTotalCost = newTotalCost + parseFloat(discount3) - newDiscount3Cost;
  }

  if (
    discount3Selected &&
    discount3Amount != "" &&
    discount3Type === "Hourly"
  ) {
    newDiscount3Cost = (totalHours * parseFloat(discount3Amount)).toFixed(2);

    newTotalCost = newTotalCost + parseFloat(discount3) - newDiscount3Cost;
  }

  //Fuel cost recalculation
  newFuelCost = parseFloat(fuelCost);
  if (fuelType === "% of Move Cost") {
    newFuelCost = ((parseFloat(fuelAmount) * newMoveCost) / 100).toFixed(2);
    newTotalCost = newTotalCost - parseFloat(fuelCost) + newFuelCost;
  }

  //Insurance cost recalculation
  newInsuranceCost = parseFloat(insuranceCost);
  if (insuranceType === "% of Move Cost") {
    newInsuranceCost = (
      (parseFloat(insuranceAmount) * newMoveCost) /
      100
    ).toFixed(2);
    newTotalCost = newTotalCost - parseFloat(insuranceCost) + newInsuranceCost;
  }

  //Total cost recalculation
  newTotalCost = getTotalCost(newTotalCost, oldMoveCost, newMoveCost);

  //Balance due cost recalculation
  newBalanceDue = getBalanceDue(oldBalanceDue, oldTotalCost, newTotalCost);
  return {
    newMoveCost,
    newTotalCost,
    newBalanceDue,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost
  };
};

export const calculateTotalCost = (money, move) => {
  console.log("money", money);
  let totalCost = 0;
  if (money.move_cost && money.move_cost != "") {
    totalCost += parseFloat(money.move_cost.move_cost);
  }
  console.log("total cost after move cost", totalCost);
  if (move.discount_selected) {
    totalCost -= parseFloat(
      money.discount.discount != "" ? money.discount.discount : 0
    );
  }
  if (move.discount2_selected) {
    totalCost -= parseFloat(
      money.discount.discount2 != "" ? money.discount.discount2 : 0
    );
  }
  if (move.discount3_selected) {
    totalCost -= parseFloat(
      money.discount.discount3 != "" ? money.discount.discount3 : 0
    );
  }
  console.log("total cost after discounts", totalCost);
  if (move.packing_selected && money.packing_supplies.total_packing != "") {
    totalCost += parseFloat(money.packing_supplies.total_packing);
  }
  console.log("total cost after packing", totalCost);
  if (move.other_cost_selected && money.other_cost.other_cost != 0) {
    totalCost += parseFloat(money.other_cost.other_cost);
  }
  console.log("total cost after other cost", totalCost);
  if (move.surchage_selected && money.surcharge.surcharge != 0) {
    totalCost += parseFloat(money.surcharge.surcharge);
  }
  console.log("total cost after surcharge", totalCost);
  if (move.fuel_cost_selected && money.fuel.fuel_cost != 0) {
    totalCost += parseFloat(money.fuel.fuel_cost);
  }
  console.log("total cost after fuel", totalCost);
  if (move.insurance_selected && money.insurance.insurance_cost != 0) {
    totalCost += parseFloat(money.insurance.insurance_cost);
  }
  console.log("total cost after insurance", totalCost);
  if (move.ferries_selected && money.ferries.ferry_cost != 0) {
    totalCost + parseFloat(money.ferries.ferry_cost);
  }
  console.log("total cost after ferries cost", totalCost);
  return totalCost;
};

export const calculateTaxes = (taxes, where, money, move) => {
  let taxCost = 0;
  taxes.forEach(province => {
    let whereProvince = where.location_to.province;
    if (whereProvince == province.description) {
      console.log("province match");
      console.log("province", province);
      console.log("where provine", whereProvince);
      let taxType = province.tax_type;
      console.log("tax type:", taxType);
      let gstHstPercent =
        province.gst_hst_percent != "" ? province.gst_hst_percent : 0;
      let pstPercent = province.pst_percent != "" ? province.pst_percent : 0;
      console.log(gstHstPercent, pstPercent);
      console.log("taxCost ");
      //If PST calculate percentage by packing supplies
      if (
        (taxType == "PST" || taxType == "GST + PST") &&
        move.packing_selected &&
        money.packing_supplies.total_packing != ""
      ) {
        taxCost += (money.packing_supplies.total_packing * pstPercent) / 100;
        console.log("total packing", money.packing_supplies.total_packing);
        console.log("pstpercent", pstPercent);
        console.log("taxCost after PST");
      }

      let totalCost = calculateTotalCost(money, move);
      //If these types then incremnet the taxtCost with these values
      if (taxType == "GST" || taxType == "GST + PST" || taxType == "HST") {
        taxCost += (totalCost * gstHstPercent) / 100;
        console.log("total cost", totalCost);
        console.log("gsthstpercent", gstHstPercent);
        console.log("taxCost after final calculation", taxCost);
      }
    }
  });
  return taxCost;
};
