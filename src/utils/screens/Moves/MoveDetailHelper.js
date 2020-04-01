/* eslint-disable operator-assignment */
/* eslint-disable radix */
import { Toast } from "native-base";
import addHours from "date-fns/addHours";
import addMinutes from "date-fns/addMinutes";
import subHours from "date-fns/subHours";
import subMinutes from "date-fns/subMinutes";
import { timeToDecimal } from "../../helperFunction";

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
export const calculateMoveCost = (moveCostType, hourlyRate, totalHours) => {
  // console.log("total hours", totalHours);
  let moveCost = 0.0;
  if (moveCostType === "Hourly" || moveCostType === "") {
    moveCost = totalHours * parseFloat(hourlyRate || 0.0);
  }

  if (moveCostType === "Flat") {
    moveCost = parseFloat(hourlyRate || 0.0);
  }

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
    if (discountType === "Flat") {
      discount = parseFloat(discountAmount || 0.0);
    } else if (discountType === "Hourly") {
      discount =
        parseFloat(discountAmount || 0.0) * parseFloat(totalHours || 0);
    } else if (discountType === "Percent") {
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
    if (fuelType === "Fixed") {
      fuelCost = parseFloat(fuelAmount || 0.0);
    } else if (fuelType === "$/Km") {
      fuelCost = parseFloat(fuelAmount || 0.0) * parseFloat(kilometers || 0);
    } else if (fuelType === "% of Move Cost") {
      fuelCost =
        (parseFloat(fuelAmount || 0.0) / 100) * parseFloat(moveCost || 0.0);
    }
  }
  return fuelCost;
};

/**
 * Function to calculate Stair Charge Cost
 * @param {number} stairChargeAmount
 * @param {string} stairChargeType
 * @param {number} stairChargeStairs
 *
 */
export const calculateStairChargeCost = (
  stairChargeAmount,
  stairChargeType,
  stairChargeStairs
  // moveCost
) => {
  let stairChargeCost = 0.0;
  const stairAmount = parseFloat(stairChargeAmount) || 0.0;
  const stairStairs = parseInt(stairChargeStairs) || 0;

  if (stairChargeType === "Per Stair" || stairChargeType === "Per Flight") {
    stairChargeCost = stairAmount * stairStairs;
  }

  return stairChargeCost;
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
    if (insuranceType === "Rate/K") {
      insuranceCost =
        parseFloat(insuranceAmount || 0.0) * parseFloat(valuation || 0.0);
    } else if (insuranceType === "% of Move Cost") {
      insuranceCost =
        (parseFloat(insuranceAmount || 0.0) / 100) *
        parseFloat(moveCost || 0.0);
    } else if (insuranceType === "¢60/lb") {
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
  const balanceDue =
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
  estimatedWorkTime,
  minimumTotalTime,
  timeDiff
) => {
  // this edition
  // const [hourBreakTime, minutesBreakTime] = breakTime.split(":");
  // const [hourTravelTime, minutesTravelTime] = travelTime.split(":");
  // const [
  //   hourEstimatedWorkTime,
  //   minutesEstimatedWorkTime
  // ] = estimatedWorkTime.split(":");

  // /** minimum total time */
  // const [
  //   hourMinimumTotalTime,
  //   minutesMinimumTotalTime
  // ] = minimumTotalTime.split(":");

  // const numHourMinTotalTime = parseInt(hourMinimumTotalTime);
  // const minutesHourMinTotalTime = parseInt(minutesMinimumTotalTime);

  // /** hour diff */
  // const [hourTimeDiff, minutesTimeDiff] = timeDiff.toString().split(":");
  // const numHourTimeDiff = parseInt(hourTimeDiff);
  // const numMinutesTimeDiff = parseInt(minutesTimeDiff);

  // // this date is only used to add the hours

  // // const dateBreakTime = new Date(2014, 6, 10, hourBreakTime, minutesBreakTime);
  // // const dateTravelTime = new Date(
  // //   2014,
  // //   6,
  // //   10,
  // //   hourTravelTime,
  // //   minutesTravelTime
  // // );

  // const dateEstimatedWorkTime = new Date(
  //   2014,
  //   6,
  //   10,
  //   hourEstimatedWorkTime,
  //   minutesEstimatedWorkTime
  // );

  // // const dateMinimumTotalTime = new Date(
  // //   2014,
  // //   6,
  // //   10,
  // //   hourMinimumTotalTime,
  // //   minutesMinimumTotalTime
  // // );

  // const dateTimeDiff = new Date(2014, 6, 10, hourTimeDiff, minutesTimeDiff);

  // function z(n) {
  //   return (n < 10 ? "0" : "") + n;
  // }

  // let totalHours = new Date();
  // // Start or stop is not set, or stop is less than start
  // if (numHourTimeDiff <= 0 || numMinutesTimeDiff <= 0) {
  //   totalHours = subHours(dateEstimatedWorkTime, hourBreakTime);
  //   totalHours = subMinutes(totalHours, minutesBreakTime);

  //   totalHours = addHours(totalHours, hourTravelTime);
  //   totalHours = addMinutes(totalHours, minutesTravelTime);

  //   // totalHours = estimatedWorkTimeLocal - breakTimeLocal + travelTimeLocal;
  // }

  // if (numHourTimeDiff > 0 || numMinutesTimeDiff > 0) {
  //   totalHours = subHours(dateTimeDiff, hourBreakTime);
  //   totalHours = subMinutes(totalHours, minutesBreakTime);

  //   totalHours = addHours(totalHours, hourTravelTime);
  //   totalHours = addMinutes(totalHours, minutesTravelTime);

  //   // totalHours = timeDiff - breakTimeLocal + travelTimeLocal;
  // }

  // const finallyHour = totalHours.getHours();
  // const finallyMinutes = totalHours.getMinutes();

  // // console.log("total hours", totalHours);
  // totalHours = `${z(finallyHour)}:${z(finallyMinutes)}`;

  // console.log(finallyHour >= numHourMinTotalTime);
  // console.log(
  //   finallyMinutes >= minutesHourMinTotalTime ||
  //     finallyMinutes < minutesHourMinTotalTime
  // );

  // totalHours =
  //   finallyHour >= numHourMinTotalTime &&
  //   (finallyMinutes >= minutesHourMinTotalTime ||
  //     finallyMinutes < minutesHourMinTotalTime)
  //     ? totalHours
  //     : minimumTotalTime;

  // // console.log("total hours", totalHours);
  // if (totalHours < 0.0) {
  //   Toast.show({
  //     text: "The total hours is negative.",
  //     duration: 5000,
  //     type: "error"
  //   });
  //   totalHours = 0.0;
  // }

  // return totalHours;

  // old function

  const breakTimeLocal = timeToDecimal(breakTime);
  const travelTimeLocal = timeToDecimal(travelTime);
  const estimatedWorkTimeLocal = timeToDecimal(estimatedWorkTime);
  const minimumTotalTimeLocal = timeToDecimal(minimumTotalTime);

  let totalHours = 0;
  // Start or stop is not set, or stop is less than start
  if (timeDiff <= 0) {
    totalHours = estimatedWorkTimeLocal - breakTimeLocal + travelTimeLocal;
  }

  if (timeDiff > 0) {
    totalHours = timeDiff - breakTimeLocal + travelTimeLocal;
  }

  // console.log("total hours", totalHours);

  totalHours =
    totalHours >= minimumTotalTimeLocal ? totalHours : minimumTotalTimeLocal;

  // console.log("total hours", totalHours);
  if (totalHours < 0.0) {
    Toast.show({
      text: "The total hours is negative.",
      duration: 5000,
      type: "error"
    });
    totalHours = 0.0;
  }

  // console.log("totalHours", totalHours);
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
 * Return mount cost discount of 3 percent
 * @param {*} moveTime
 */
export const calculateDiscountThreePercent = moveCost =>
  Math.floor(moveCost * 3) / 100;

/**
 * Return mount cost discount of 5 percent
 * @param {*} moveTime
 */
export const calculateDiscountFiveSeniorsPercent = moveCost =>
  Math.floor(moveCost * 5) / 100;

/**
 * Return mount cost discount of 10 percent
 * @param {*} moveTime
 */
export const calculateDiscountTenMidMonthPercent = moveCost =>
  Math.floor(moveCost * 10) / 100;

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
 * @param {*} stairChargeAmount,
 * @param {*} stairChargeType,
 * @param {*} stairChargeStairs,
 * @param {*} threePCashDiscountSelected,
 * @param {*} fivePSeniorsDiscountSelected,

 */
export const recalculateAllCosts = (
  moveCostType,
  timeStop,
  timeBreak,
  travel,
  timeDiff,
  estimatedWorkTime,
  minimumTotalTime,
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
  stopLocationList,
  stairChargeAmount,
  stairChargeType,
  stairChargeStairs,
  // 3% Discount
  threePCashDiscountSelected,
  // 5% Discount
  fivePSeniorsDiscountSelected,
  // 10% Discount
  tenPMidMonthDiscountSelected
) => {
  // Get total hours considering timeBreak, travel and to calculate discount if discount type is percent
  const totalHours = getTotalHours(
    timeBreak,
    travel,
    estimatedWorkTime,
    minimumTotalTime,
    timeDiff
  );

  // totalHours = totalHours ? parseFloat(totalHours.split(":").join(".")) : 0;
  // console.log(`Total hours: ${totalHours}`);

  // Move cost calculation
  const moveCost = calculateMoveCost(
    moveCostType,
    moveCostHourlyRate,
    totalHours
  );
  // console.log(`Move cost: ${moveCost}`);

  // Discount 1 cost calculation
  const discount1Cost = calculateDiscount(
    discount1Selected,
    discount1Amount,
    discount1Type,
    moveCost,
    totalHours
  );
  // console.log(`Discount 1: ${discount1Cost}`);

  // Discount 1 cost calculation
  const discount2Cost = calculateDiscount(
    discount2Selected,
    discount2Amount,
    discount2Type,
    moveCost,
    totalHours
  );
  // console.log(`Discount 2: ${discount2Cost}`);

  // Discount 1 cost calculation
  const discount3Cost = calculateDiscount(
    discount3Selected,
    discount3Amount,
    discount3Type,
    moveCost,
    totalHours
  );
  // console.log(`Discount 3: ${discount3Cost}`);

  // Fuel cost calculation
  const fuelCost = calculateFuelCost(
    fuelSelected,
    fuelAmount,
    fuelType,
    moveCost,
    fuelKilometers
  );
  // console.log(`Fuel cost: ${fuelCost}`);

  const stairChargeCost = calculateStairChargeCost(
    stairChargeAmount,
    stairChargeType,
    stairChargeStairs
  );
  // console.log(`Stair Cost: ${stairChargeCost}`);

  // Insurance cost calculation
  const insuranceCost = calculateInsuranceCost(
    insuranceSelected,
    insuranceAmount,
    insuranceType,
    moveCost,
    insuranceValuation
  );
  // console.log(`Insurance cost: ${insuranceCost}`);

  const packingSuppliesCost = packingSuppliesSelected
    ? parseFloat(packingSuppliesAmount || 0.0)
    : 0.0;
  // console.log(`Packing cost: ${packingSuppliesCost}`);

  const otherCostCost = otherCostSelected
    ? parseFloat(otherCostAmount || 0.0)
    : 0.0;
  // console.log(`Other cost: ${otherCostCost}`);

  const surchargeCost = surchargeSelected
    ? parseFloat(surchargeAmount || 0.0)
    : 0.0;
  // console.log(`Surcharge cost: ${surchargeCost}`);

  const ferriesCost = ferriesSelected ? parseFloat(ferriesAmount || 0.0) : 0.0;
  // console.log(`Ferries cost: ${ferriesCost}`);

  const settlementCost = settlementSelected
    ? parseFloat(settlementAmount || 0.0)
    : 0.0;
  // console.log(`Settlement cost: ${settlementCost}`);

  const tipCost = tipSelected ? parseFloat(tipAmount || 0.0) : 0.0;
  // console.log(`Tip cost: ${tipCost}`);

  // console.log(`Stop location list: `);
  // console.log(stopLocationList);
  const totalCostCalculateThreePercent = calculateDiscountThreePercent(
    moveCost
  );

  const totalCostCalculateFiveSeniorsPercent = calculateDiscountFiveSeniorsPercent(
    moveCost
  );

  const totalCostCalculateTenMidMonthPercent = calculateDiscountTenMidMonthPercent(
    moveCost
  );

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
    parseFloat(tipCost || 0.0) +
    parseFloat(stairChargeCost || 0.0);

  if (threePCashDiscountSelected) {
    totalCost = totalCost - totalCostCalculateThreePercent;
  }

  if (fivePSeniorsDiscountSelected) {
    totalCost = totalCost - totalCostCalculateFiveSeniorsPercent;
  }

  if (tenPMidMonthDiscountSelected) {
    totalCost = totalCost - totalCostCalculateTenMidMonthPercent;
  }

  // Calculate taxes without tip cost
  const stopLocationListLength = stopLocationList.length;
  const lastStopLocationProvince =
    stopLocationListLength > 0
      ? stopLocationList[stopLocationListLength - 1]["province"]
      : "";

  const taxesCost = calculateTaxes(
    // pstChecked,
    gstHstChecked,
    taxes,
    lastStopLocationProvince,
    // packingSuppliesAmount,
    parseFloat(totalCost) - parseFloat(tipCost)
  );

  totalCost =
    parseFloat(totalCost || 0.0) + parseFloat(taxesCost.taxCost || 0.0);

  const balanceDue = calculateBalanceDue(totalCost, deposit, payment);
  // console.log(`Balance due: ${balanceDue}`);

  return {
    newMoveCost: moveCost,
    newTotalCost: totalCost,
    newBalanceDue: balanceDue,
    newDiscount1Cost: discount1Cost,
    newDiscount2Cost: discount2Cost,
    newDiscount3Cost: discount3Cost,
    newFuelCost: fuelCost,
    newStairChargeCost: stairChargeCost,
    newInsuranceCost: insuranceCost,
    newTotalCostCalculateThreePercent: threePCashDiscountSelected
      ? totalCostCalculateThreePercent
      : 0,
    newTotalCostCalculateFiveSeniorsPercent: fivePSeniorsDiscountSelected
      ? totalCostCalculateFiveSeniorsPercent
      : 0,
    newTotalCostCalculateTenMidMonthPercent: tenPMidMonthDiscountSelected
      ? totalCostCalculateTenMidMonthPercent
      : 0,
    hstTax: taxesCost.hstTax
    // pstTax: taxesCost.pstTax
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
  gstHstChecked,
  taxes,
  whereProvince,
  totalCost
) => {
  let taxCost = 0.0;
  let gstTaxAmount = 0.0;

  taxes.forEach(province => {
    if (whereProvince === province.description) {
      const gstHstPercent = province.gst_hst_percent
        ? province.gst_hst_percent
        : 0;

      if (gstHstChecked) {
        gstTaxAmount = (totalCost * gstHstPercent) / 100;
      }

      taxCost = parseFloat(gstTaxAmount || 0);
    }
  });
  return {
    taxCost,
    hstTax: gstTaxAmount
  };

  //   pstChecked,
  //   gstHstChecked,
  //   taxes,
  //   whereProvince,
  //   totalPacking,
  //   totalCost
  // ) => {
  //   let taxCost = 0.0;
  //   let gstTaxAmount = 0.0;
  //   let pstTaxAmount = 0.0;
  //   let totalPackingLocale = 0.0;

  //   taxes.forEach(province => {
  //     if (whereProvince === province.description) {
  //       const gstHstPercent = province.gst_hst_percent
  //         ? province.gst_hst_percent
  //         : 0;
  //       const pstPercent = province.pst_percent ? province.pst_percent : 0;
  //       if (gstHstChecked) {
  //         gstTaxAmount = (totalCost * gstHstPercent) / 100;
  //       }

  //       if (pstChecked) {
  //         totalPackingLocale = totalPacking || 0;
  //         pstTaxAmount = (totalPackingLocale * pstPercent) / 100;
  //       }

  //       taxCost = parseFloat(gstTaxAmount || 0) + parseFloat(pstTaxAmount || 0);
  //     }
  //   });
  //   return {
  //     taxCost,
  //     pstTax: pstTaxAmount,
  //     hstTax: gstTaxAmount
  //   };
};
