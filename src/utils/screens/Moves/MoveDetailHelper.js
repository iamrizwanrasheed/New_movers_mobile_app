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
export const calculateMoveCost = (
  moveCostType,
  hourlyRate,
<<<<<<< HEAD
  totalHours
) => {
  console.log("total hours", totalHours);
   let moveCost = 0.0;
   if (moveCostType === 'Hourly' || moveCostType === '') {
      moveCost = totalHours * parseFloat(hourlyRate || 0.0);
   }

   if (moveCostType === 'Flat') {
    moveCost = parseFloat(hourlyRate || 0.0);
   }

  // if (timeStop && (moveCostType == "Hourly" || moveCostType == "")) {
  //   moveCost =
  //     (parseFloat(startStopDiffTime || 0) -
  //       parseFloat(breakTime || 0) +
  //       parseFloat(travelTime || 0)) *
  //     parseFloat(hourlyRate || 0.0);
  // } else if (timeStop && moveCostType == "Flat") {
  //   moveCost = parseFloat(hourlyRate || 0.0);
  // } else {
  //   if (moveCostType == "Flat") {
  //     moveCost = parseFloat(hourlyRate || 0.0);
  //   } else {
  //     moveCost =
  //       (parseFloat(estimationTime || 0.0) +
  //         parseFloat(travelTime || 0) -
  //         parseFloat(breakTime || 0)) *
  //       parseFloat(hourlyRate || 0.0);
  //   }
  // }
=======
  startStopDiffTime,
  travelTime,
  breakTime,
  timeStop,
  estimationTime
) => {
  const breakTimeHours = breakTime ? breakTime.split(":")[0] : 0;
  const breakTimeMinutes = breakTime ? (breakTime.split(":")[1] * 100) / 60 : 0;
  breakTime = parseFloat(`${breakTimeHours}.${breakTimeMinutes}`);

  const travelTimeHours = travelTime ? travelTime.split(":")[0] : 0;
  const travelTimeMinutes = travelTime
    ? (travelTime.split(":")[1] * 100) / 60
    : 0;
  travelTime = parseFloat(`${travelTimeHours}.${travelTimeMinutes}`);

  const estimationTimeHours = estimationTime ? estimationTime.split(":")[0] : 0;
  const estimationTimeMinutes = estimationTime
    ? (estimationTime.split(":")[1] * 100) / 60
    : 0;
  estimationTime = parseFloat(
    `${estimationTimeHours}.${estimationTimeMinutes}`
  );

  let moveCost = 0.0;
  if (timeStop && (moveCostType === "Hourly" || moveCostType === "")) {
    moveCost =
      (parseFloat(startStopDiffTime || 0) -
        parseFloat(breakTime || 0) +
        parseFloat(travelTime || 0)) *
      parseFloat(hourlyRate || 0.0);
  } else if (timeStop && moveCostType === "Flat") {
    moveCost = parseFloat(hourlyRate || 0.0);
  } else if (moveCostType === "Flat") {
    moveCost = parseFloat(hourlyRate || 0.0);
  } else {
    moveCost =
      (parseFloat(estimationTime || 0.0) +
        parseFloat(travelTime || 0) -
        parseFloat(breakTime || 0)) *
      parseFloat(hourlyRate || 0.0);
  }
>>>>>>> 38-revised-layout-for-money-card
  moveCost = Math.round(moveCost * 100) / 100;
  return moveCost;
};

/**
 * Function to calculate discounts based on moveCost
 * @param {boolean} discount1Selected
 * @param {number} discount1Amount
 * @param {string} discount1Type
 * @param {number} moveCost
 */
export const calculateDiscount = (
  discountSelected,
  discountAmount,
  discountType,
  moveCost,
  totalHours
) => {
  let discount = 0.0;
  if (discountSelected) {
<<<<<<< HEAD
    if (discountType == "Flat") {
      discount = parseFloat(discountAmount || 0.0);
    } else if (discountType == "Hourly") {
      discount =
        parseFloat(discountAmount || 0.0) * parseFloat(totalHours || 0);
    } else if (discountType == "Percent") {
=======
    if (discountType === "Flat") {
      discount = parseFloat(discountAmount || 0.0);
    } else if (discountType === "Hourly") {
      discount =
        parseFloat(discountAmount || 0.0) * parseFloat(totalHours || 0);
    } else if (discountType === "Percent") {
>>>>>>> 38-revised-layout-for-money-card
      discount =
        (parseFloat(discountAmount || 0.0) / 100) * parseFloat(moveCost || 0.0);
    }
  }
  return discount;
};

/**
 * Function to calculate Fuel Cost
 * @param {boolean} fuelSelected
 * @param {number} fuelAmount
 * @param {string} fuelType
 * @param {number} moveCost
 * @param {number} kilometers
 */
export const calculateFuelCost = (
  fuelSelected,
  fuelAmount,
  fuelType,
  moveCost,
  kilometers
) => {
  let fuelCost = 0.0;
  if (fuelSelected) {
<<<<<<< HEAD
    if (fuelType == "Fixed") {
      fuelCost = parseFloat(fuelAmount || 0.0);
    } else if (fuelType == "$/Km") {
      fuelCost = parseFloat(fuelAmount || 0.0) * parseFloat(kilometers || 0);
    } else if (fuelType == "% of Move Cost") {
=======
    if (fuelType === "Fixed") {
      fuelCost = parseFloat(fuelAmount || 0.0);
    } else if (fuelType === "$/Km") {
      fuelCost = parseFloat(fuelAmount || 0.0) * parseFloat(kilometers || 0);
    } else if (fuelType === "% of Move Cost") {
>>>>>>> 38-revised-layout-for-money-card
      fuelCost =
        (parseFloat(fuelAmount || 0.0) / 100) * parseFloat(moveCost || 0.0);
    }
  }
  return fuelCost;
};
/**
 * Function to calculate Insurance Cost
 * @param {boolean} insuranceSelected
 * @param {number} insuranceAmount
 * @param {string} insuranceType
 * @param {number} moveCost
 * @param {number} valuation
 */
export const calculateInsuranceCost = (
  insuranceSelected,
  insuranceAmount,
  insuranceType,
  moveCost,
  valuation
) => {
  let insuranceCost = 0.0;
  if (insuranceSelected) {
<<<<<<< HEAD
    if (insuranceType == "Rate/K") {
      insuranceCost =
        parseFloat(insuranceAmount || 0.0) * parseFloat(valuation || 0.0);
    } else if (insuranceType == "% of Move Cost") {
      insuranceCost =
        (parseFloat(insuranceAmount || 0.0) / 100) *
        parseFloat(moveCost || 0.0);
    } else if (insuranceType == "¢60/lb") {
=======
    if (insuranceType === "Rate/K") {
      insuranceCost =
        parseFloat(insuranceAmount || 0.0) * parseFloat(valuation || 0.0);
    } else if (insuranceType === "% of Move Cost") {
      insuranceCost =
        (parseFloat(insuranceAmount || 0.0) / 100) *
        parseFloat(moveCost || 0.0);
    } else if (insuranceType === "¢60/lb") {
>>>>>>> 38-revised-layout-for-money-card
      insuranceCost = 0.0;
    } else {
      insuranceCost = parseFloat(insuranceAmount || 0.0);
    }
  }
  return insuranceCost;
};

/**
 * Function to calculate Balance Due
 * @param {number} totalCost
 * @param {number} deposit
 * @param {number} payment
 */
export const calculateBalanceDue = (totalCost, deposit, payment) => {
<<<<<<< HEAD
  let balanceDue =
=======
  const balanceDue =
>>>>>>> 38-revised-layout-for-money-card
    parseFloat(totalCost || 0.0) -
    parseFloat(deposit || 0.0) -
    parseFloat(payment || 0.0);
  return balanceDue;
};

/**
 * Get total hours break, start, stop, travel
 */
export const getTotalHours = (
  breakTime,
  travelTime,
  estimationTime,
<<<<<<< HEAD
  timeDiff
=======
  timeDiff,
  timeStop
>>>>>>> 38-revised-layout-for-money-card
) => {
  const breakTimeHours = breakTime.split(":")[0];
  const breakTimeMinutes = (breakTime.split(":")[1] * 100) / 60;
  breakTime = parseFloat(`${breakTimeHours}.${breakTimeMinutes}`);

  const travelTimeHours = travelTime.split(":")[0];
  const travelTimeMinutes = (travelTime.split(":")[1] * 100) / 60;
  travelTime = parseFloat(`${travelTimeHours}.${travelTimeMinutes}`);

  const estimationTimeHours = estimationTime.split(":")[0];
  const estimationTimeMinutes = (estimationTime.split(":")[1] * 100) / 60;
  estimationTime = parseFloat(
    `${estimationTimeHours}.${estimationTimeMinutes}`
  );
<<<<<<< HEAD

  let totalHours = timeDiff - breakTime + travelTime;
  totalHours = totalHours >= estimationTime ? totalHours : estimationTime;

=======

  let totalHours = timeStop
    ? timeDiff - breakTime + travelTime
    : estimationTime + travelTime;
>>>>>>> 38-revised-layout-for-money-card
  if (totalHours < 0.0) {
    Toast.show({
      text: "The total hours is negative.",
      duration: 5000,
      type: "error"
    });
    totalHours = 0.0;
  }
  return totalHours;
};

/**
 * Return for over 24 hours if the time is greater than 24 hours
 * @param {*} moveTime
 */
export const isGreaterThan24Hours = moveTime => {
  const now = new Date();
  const mtime = new Date(moveTime);
  const diff = (now - mtime) / 1000 / 60 / 60;
  if (diff >= 24) {
    return "for over 24 hours";
  }
  return "";
};

/**
 * Recalculate all costs and return =>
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
  settlementSelected,
  settlementAmount,
  tipSelected,
  tipAmount,
  deposit,
  payment,
  taxes,
  pstChecked,
  gstHstChecked,
  stopLocationList
) => {
<<<<<<< HEAD
  // Get total hours considering timeBreak, travel and to calculate discount if discount type is percent
  let totalHours = getTotalHours(
=======
  // Move cost calculation
  const moveCost = calculateMoveCost(
    moveCostType,
    moveCostHourlyRate,
    timeDiff,
    travel,
    timeBreak,
    timeStop,
    estimationTime
  );

  // Get total hours considering timeBreak, travel and to calculate discount if discount type is percent
  const totalHours = getTotalHours(
>>>>>>> 38-revised-layout-for-money-card
    timeBreak,
    travel,
    estimationTime,
    timeDiff,
<<<<<<< HEAD
  );
  console.log(`Total hours: ${totalHours}`);

  // Move cost calculation
  let moveCost = calculateMoveCost(
    moveCostType,
    moveCostHourlyRate,
    totalHours
  );
  console.log(`Move cost: ${moveCost}`);

  // Discount 1 cost calculation
  let discount1Cost = calculateDiscount(
=======
    timeStop
  );

  // Discount 1 cost calculation
  const discount1Cost = calculateDiscount(
>>>>>>> 38-revised-layout-for-money-card
    discount1Selected,
    discount1Amount,
    discount1Type,
    moveCost,
    totalHours
  );
<<<<<<< HEAD
  console.log(`Discount 1: ${discount1Cost}`);

  // Discount 1 cost calculation
  let discount2Cost = calculateDiscount(
=======

  // Discount 1 cost calculation
  const discount2Cost = calculateDiscount(
>>>>>>> 38-revised-layout-for-money-card
    discount2Selected,
    discount2Amount,
    discount2Type,
    moveCost,
    totalHours
  );
<<<<<<< HEAD
  console.log(`Discount 2: ${discount2Cost}`);

  // Discount 1 cost calculation
  let discount3Cost = calculateDiscount(
=======

  // Discount 1 cost calculation
  const discount3Cost = calculateDiscount(
>>>>>>> 38-revised-layout-for-money-card
    discount3Selected,
    discount3Amount,
    discount3Type,
    moveCost,
    totalHours
  );
<<<<<<< HEAD
  console.log(`Discount 3: ${discount3Cost}`);

  // Fuel cost calculation
  let fuelCost = calculateFuelCost(
=======

  // Fuel cost calculation
  const fuelCost = calculateFuelCost(
>>>>>>> 38-revised-layout-for-money-card
    fuelSelected,
    fuelAmount,
    fuelType,
    moveCost,
    fuelKilometers
  );
<<<<<<< HEAD
  console.log(`Fuel cost: ${fuelCost}`);

  // Insurance cost calculation
  let insuranceCost = calculateInsuranceCost(
=======

  // Insurance cost calculation
  const insuranceCost = calculateInsuranceCost(
>>>>>>> 38-revised-layout-for-money-card
    insuranceSelected,
    insuranceAmount,
    insuranceType,
    moveCost,
    insuranceValuation
  );
<<<<<<< HEAD
  console.log(`Insurance cost: ${insuranceCost}`);

  let packingSuppliesCost = packingSuppliesSelected
    ? parseFloat(packingSuppliesAmount || 0.0)
    : 0.0;
  console.log(`Packing cost: ${packingSuppliesCost}`);

  let otherCostCost = otherCostSelected
    ? parseFloat(otherCostAmount || 0.0)
    : 0.0;
  console.log(`Other cost: ${otherCostCost}`);

  let surchargeCost = surchargeSelected
    ? parseFloat(surchargeAmount || 0.0)
    : 0.0;
  console.log(`Surcharge cost: ${surchargeCost}`);

  let ferriesCost = ferriesSelected ? parseFloat(ferriesAmount || 0.0) : 0.0;
  console.log(`Ferries cost: ${ferriesCost}`);

  let settlementCost = settlementSelected
    ? parseFloat(settlementAmount || 0.0)
    : 0.0;
  console.log(`Settlement cost: ${settlementCost}`);

  let tipCost = tipSelected ? parseFloat(tipAmount || 0.0) : 0.0;
  console.log(`Tip cost: ${tipCost}`);

  console.log(`Stop location list: `);
  console.log(stopLocationList);
=======

  const packingSuppliesCost = packingSuppliesSelected
    ? parseFloat(packingSuppliesAmount || 0.0)
    : 0.0;

  const otherCostCost = otherCostSelected
    ? parseFloat(otherCostAmount || 0.0)
    : 0.0;

  const surchargeCost = surchargeSelected
    ? parseFloat(surchargeAmount || 0.0)
    : 0.0;

  const ferriesCost = ferriesSelected ? parseFloat(ferriesAmount || 0.0) : 0.0;

  const settlementCost = settlementSelected
    ? parseFloat(settlementAmount || 0.0)
    : 0.0;

  const tipCost = tipSelected ? parseFloat(tipAmount || 0.0) : 0.0;
>>>>>>> 38-revised-layout-for-money-card

  let totalCost =
    parseFloat(moveCost || 0.0) -
    parseFloat(discount1Cost || 0.0) -
    parseFloat(discount2Cost || 0.0) -
    parseFloat(discount3Cost || 0.0) -
    parseFloat(settlementCost || 0.0) +
    parseFloat(fuelCost || 0.0) +
    parseFloat(insuranceCost || 0.0) +
    parseFloat(packingSuppliesCost || 0.0) +
    parseFloat(otherCostCost || 0.0) +
    parseFloat(surchargeCost || 0.0) +
    parseFloat(ferriesCost || 0.0) +
    parseFloat(tipCost || 0.0);
<<<<<<< HEAD

  console.log(`Total cost: ${totalCost}`);

  // Calculate taxes without tip cost
  let stopLocationListLength = stopLocationList.length;
  let lastStopLocationProvince =
    stopLocationListLength > 0
      ? stopLocationList[stopLocationListLength - 1]["province"]
      : "";
  let taxesCost = calculateTaxes(
=======

  // Calculate taxes without tip cost
  const stopLocationListLength = stopLocationList.length;
  const lastStopLocationProvince =
    stopLocationListLength > 0
      ? stopLocationList[stopLocationListLength - 1].province
      : "";
  const taxesCost = calculateTaxes(
>>>>>>> 38-revised-layout-for-money-card
    pstChecked,
    gstHstChecked,
    taxes,
    lastStopLocationProvince,
    packingSuppliesAmount,
    parseFloat(totalCost) - parseFloat(tipCost)
  );
  totalCost =
<<<<<<< HEAD
    parseFloat(totalCost || 0.0) + parseFloat(taxesCost["taxCost"] || 0.0);
  console.log(`Total cost with taxes: ${totalCost}`);
  console.log(`Taxes cost: ${taxesCost["taxCost"]}`);
  console.log(`Taxes PST cost: ${taxesCost["pstTax"]}`);
  console.log(`Taxes HST cost: ${taxesCost["hstTax"]}`);

  let balanceDue = calculateBalanceDue(totalCost, deposit, payment);
  console.log(`Balance due: ${balanceDue}`);
=======
    parseFloat(totalCost || 0.0) + parseFloat(taxesCost.taxCost || 0.0);

  const balanceDue = calculateBalanceDue(totalCost, deposit, payment);
>>>>>>> 38-revised-layout-for-money-card

  return {
    newMoveCost: moveCost,
    newTotalCost: totalCost,
    newBalanceDue: balanceDue,
    newDiscount1Cost: discount1Cost,
    newDiscount2Cost: discount2Cost,
    newDiscount3Cost: discount3Cost,
    newFuelCost: fuelCost,
    newInsuranceCost: insuranceCost,
<<<<<<< HEAD
    hstTax: taxesCost["hstTax"],
    pstTax: taxesCost["pstTax"]
=======
    hstTax: taxesCost.hstTax,
    pstTax: taxesCost.pstTax
>>>>>>> 38-revised-layout-for-money-card
  };
};

/**
 * Function to calculate taxes based on last stop location provided
 * @param {*} taxes
 * @param {*} whereProvince
 * @param {*} totalPacking
 * @param {*} totalCost
 */
export const calculateTaxes = (
  pstChecked,
  gstHstChecked,
  taxes,
  whereProvince,
  totalPacking,
  totalCost
) => {
  let taxCost = 0.0;
  let gstTaxAmount = 0.0;
  let pstTaxAmount = 0.0;

  taxes.forEach(province => {
    if (whereProvince === province.description) {
      const gstHstPercent = province.gst_hst_percent
        ? province.gst_hst_percent
        : 0;
      const pstPercent = province.pst_percent ? province.pst_percent : 0;
      if (gstHstChecked) {
        gstTaxAmount = (totalCost * gstHstPercent) / 100;
      }

      if (pstChecked) {
        totalPacking = totalPacking || 0;
        pstTaxAmount = (totalPacking * pstPercent) / 100;
      }

      taxCost = parseFloat(gstTaxAmount || 0) + parseFloat(pstTaxAmount || 0);
    }
  });
  return {
<<<<<<< HEAD
    taxCost: taxCost,
=======
    taxCost,
>>>>>>> 38-revised-layout-for-money-card
    pstTax: pstTaxAmount,
    hstTax: gstTaxAmount
  };
};
