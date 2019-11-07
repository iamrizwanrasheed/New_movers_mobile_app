/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import {
  calculateMoveCost,
  calculateDiscount,
  calculateFuelCost,
  getTotalHours,
  calculateTaxes,
  recalculateAllCosts,
} from "../../../../src/utils/screens/Moves/MoveDetailHelper";

describe("calculateMoveCost", () => {
  test("with no timeStop and flat", () => {
    var data = {
      moveCostType: "Flat",
      hourlyRate: 50,
      startStopDiffTime: 10,
      travelTime: "00:00",
      breakTime: "00:00",
      timeStop: undefined,
      estimationTime: "02:00",
    }
    var expected = 50
    expect(calculateMoveCost(data.moveCostType, data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("with no timeStop and hourly", () => {
    var data = {
      moveCostType: "Hourly",
      hourlyRate: 50,
      startStopDiffTime: 0,
      travelTime: "05:00",
      breakTime: "01:00",
      timeStop: undefined,
      estimationTime: "02:00",
    }
    var expected = 300
    expect(calculateMoveCost(data.moveCostType, data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("with no timeStop, no travel, no breaktime and hourly", () => {
    var data = {
      moveCostType: "Hourly",
      hourlyRate: 50,
      startStopDiffTime: 0,
      travelTime: undefined,
      breakTime: undefined,
      timeStop: undefined,
      estimationTime: "04:00",
    }
    var expected = 200
    expect(calculateMoveCost(data.moveCostType, data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("with no timeStop, no travel, no breaktime and hourly", () => {
    var data = {
      moveCostType: "Hourly",
      hourlyRate: 200,
      startStopDiffTime: 0,
      travelTime: undefined,
      breakTime: undefined,
      timeStop: undefined,
      estimationTime: "01:00",
    }
    var expected = 200
    expect(calculateMoveCost(data.moveCostType, data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("hourlyRate 0", () => {
    var data = {
      moveCostType: "Hourly",
      hourlyRate: 0,
      startStopDiffTime: 0,
      travelTime: undefined,
      breakTime: undefined,
      timeStop: undefined,
      estimationTime: "04:00",
    }
    var expected = 0
    expect(calculateMoveCost(data.moveCostType, data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("hourlyRate undefined", () => {
    var data = {
      moveCostType: "",
      hourlyRate: undefined,
      startStopDiffTime: 0,
      travelTime: undefined,
      breakTime: undefined,
      timeStop: undefined,
      estimationTime: "04:00",
    }
    var expected = 0
    expect(calculateMoveCost(data.moveCostType, data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });
});

describe("calculateDiscounts", () => {
  test("Flat discount", () => {
    var data = {
      discountSelected: true,
      discountAmount: 100,
      discountType: "Flat",
      moveCost: 100,
      totalHours: 10
    }
    var expected = 100
    expect(calculateDiscount(data.discountSelected, data.discountAmount, data.discountType, data.moveCost, data.totalHours)).toBe(expected)
  });

  test("Hourly discount", () => {
    var data = {
      discountSelected: true,
      discountAmount: 100,
      discountType: "Hourly",
      moveCost: 100,
      totalHours: 10
    }
    var expected = 1000
    expect(calculateDiscount(data.discountSelected, data.discountAmount, data.discountType, data.moveCost, data.totalHours)).toBe(expected)
  });

  test("Percent discount", () => {
    var data = {
      discountSelected: true,
      discountAmount: 100,
      discountType: "Percent",
      moveCost: 100,
      totalHours: 10
    }
    var expected = 100
    expect(calculateDiscount(data.discountSelected, data.discountAmount, data.discountType, data.moveCost, data.totalHours)).toBe(expected)
  });

  test("Discount not selected", () => {
    var data = {
      discountSelected: false,
      discountAmount: 100,
      discountType: "Percent",
      moveCost: 100,
      totalHours: 10
    }
    var expected = 0
    expect(calculateDiscount(data.discountSelected, data.discountAmount, data.discountType, data.moveCost, data.totalHours)).toBe(expected)
  });
});

describe("calculateFuelCost", () => {
  test("Fixed", () => {
    var data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "Fixed",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 100
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });

  test("$/Km", () => {
    var data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "$/Km",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 1000
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });

  test("% of Move Cost", () => {
    var data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 100
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });

  test("Fuel not selected", () => {
    var data = {
      fuelSelected: false,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 0
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });
});

describe("calculateInsuranceCost", () => {
  test("Fixed", () => {
    var data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "Fixed",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 100
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });

  test("$/Km", () => {
    var data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "$/Km",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 1000
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });

  test("% of Move Cost", () => {
    var data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 100
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });

  test("Insurance not selected", () => {
    var data = {
      fuelSelected: false,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    }
    var expected = 0
    expect(calculateFuelCost(data.fuelSelected, data.fuelAmount, data.fuelType, data.moveCost, data.kilometers)).toBe(expected)
  });
});

describe("Get total hours, if not timestop, estimation time + travel", () => {
  test("Without timestop", () => {
    var data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimationTime: "02:00",
      timeDiff: 10,
      timeStop: undefined
    }

    // Travel time + estimation time
    var expected = 4
    expect(getTotalHours(data.breakTime, data.travelTime, data.estimationTime, data.timeDiff, data.timeStop)).toBe(expected);
  });

  test("With timestop", () => {
    var data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimationTime: "02:00",
      timeDiff: 10,
      timeStop: "01:00"
    }

    // Travel time - break time + timeDiff
    var expected = 11
    expect(getTotalHours(data.breakTime, data.travelTime, data.estimationTime, data.timeDiff, data.timeStop)).toBe(expected);
  });
});

describe("calculateTaxes", () => {
  test("pstChecked", () => {
    var data = {
      pstChecked: true,
      gstHstChecked: true,
      taxes: [
        {
          description: "cde",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    }
    var result = calculateTaxes(data.pstChecked, data.gstHstChecked, data.taxes, data.whereProvince, data.totalPacking, data.totalCost);
    expect(result['taxCost']).toBe(40);
    expect(result['hstTax']).toBe(25);
    expect(result['pstTax']).toBe(15);
  });

  test("pstNotChecked", () => {
    var data = {
      pstChecked: false,
      gstHstChecked: true,
      taxes: [
        {
          description: "cde",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    }
    var result = calculateTaxes(data.pstChecked, data.gstHstChecked, data.taxes, data.whereProvince, data.totalPacking, data.totalCost);
    expect(result['taxCost']).toBe(25);
    expect(result['hstTax']).toBe(25);
    expect(result['pstTax']).toBe(0);
  });

  test("gstHstpstNotChecked", () => {
    var data = {
      pstChecked: false,
      gstHstChecked: false,
      taxes: [
        {
          description: "cde",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    }
    var result = calculateTaxes(data.pstChecked, data.gstHstChecked, data.taxes, data.whereProvince, data.totalPacking, data.totalCost);
    expect(result['taxCost']).toBe(0);
    expect(result['hstTax']).toBe(0);
    expect(result['pstTax']).toBe(0);
  });

  test("no country match", () => {
    var data = {
      pstChecked: false,
      gstHstChecked: false,
      taxes: [
        {
          description: "enc",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    }
    var result = calculateTaxes(data.pstChecked, data.gstHstChecked, data.taxes, data.whereProvince, data.totalPacking, data.totalCost);
    expect(result['taxCost']).toBe(0);
    expect(result['hstTax']).toBe(0);
    expect(result['pstTax']).toBe(0);
  });
});

describe("recalculateAllCosts", () => {
  test("Flat Move Cost", () => {
    var data = {
      moveCostType: "Flat",
      timeStop: "13:55",
      timeBreak: "01:00",
      travel: "03:00",
      timeDiff: 5,
      estimationTime: "10:00",
      moveCostHourlyRate: "100.50",
      discount1Selected: false,
      discount1Amount: 150.55,
      discount1Type: "Fixed",
      discount2Selected: false,
      discount2Amount: 150,
      discount2Type: "Hourly",
      discount3Selected: true,
      discount3Amount: 100,
      discount3Type: "Percent",
      fuelSelected: false,
      fuelAmount: null,
      fuelType: null,
      fuelKilometers: null,
      insuranceSelected: false,
      insuranceType: null,
      insuranceAmount: null,
      insuranceValuation: null,
      packingSuppliesSelected: true,
      packingSuppliesAmount: 150,
      otherCostSelected: false,
      otherCostAmount: null,
      surchargeSelected: false,
      surchargeAmount: null,
      ferriesSelected: false,
      ferriesAmount: null,
      tipSelected: true,
      tipAmount: 150,
      deposit: 100,
      payment: 100,
      taxes: [
        {
          description: "enc",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      pstChecked: false,
      gstHstChecked: false,
      stopLocationList: [
        {
          'province': "cde"
        }
      ],
    }

    var result = recalculateAllCosts(
      data.moveCostType,
      data.timeStop,
      data.timeBreak,
      data.travel,
      data.timeDiff,
      data.estimationTime,
      data.moveCostHourlyRate,
      data.discount1Selected,
      data.discount1Amount,
      data.discount1Type,
      data.discount2Selected,
      data.discount2Amount,
      data.discount2Type,
      data.discount3Selected,
      data.discount3Amount,
      data.discount3Type,
      data.fuelSelected,
      data.fuelAmount,
      data.fuelType,
      data.fuelKilometers,
      data.insuranceSelected,
      data.insuranceType,
      data.insuranceAmount,
      data.insuranceValuation,
      data.packingSuppliesSelected,
      data.packingSuppliesAmount,
      data.otherCostSelected,
      data.otherCostAmount,
      data.surchargeSelected,
      data.surchargeAmount,
      data.ferriesSelected,
      data.ferriesAmount,
      data.tipSelected,
      data.tipAmount,
      data.deposit,
      data.payment,
      data.taxes,
      data.pstChecked,
      data.gstHstChecked,
      data.stopLocationList
    )
    expect(result["newMoveCost"]).toBe(100.50);
    expect(result["newTotalCost"]).toBe(300);
    expect(result["newBalanceDue"]).toBe(100);
    expect(result["newDiscount1Cost"]).toBe(0);
    expect(result["newDiscount2Cost"]).toBe(0);
    expect(result["newDiscount3Cost"]).toBe(100.5);
    expect(result["newFuelCost"]).toBe(0);
    expect(result["newInsuranceCost"]).toBe(0);
    expect(result["hstTax"]).toBe(0);
    expect(result["pstTax"]).toBe(0);
  });

  test("Houryly Move Cost and Time Stop with timebreak and travel", () => {
    var data = {
      moveCostType: "Hourly",
      timeStop: "13:55",
      timeBreak: "01:00",
      travel: "03:00",
      timeDiff: 5,
      estimationTime: "10:00",
      moveCostHourlyRate: "100.50",
      discount1Selected: false,
      discount1Amount: 150.55,
      discount1Type: "Fixed",
      discount2Selected: false,
      discount2Amount: 150,
      discount2Type: "Hourly",
      discount3Selected: true,
      discount3Amount: 100,
      discount3Type: "Percent",
      fuelSelected: false,
      fuelAmount: null,
      fuelType: null,
      fuelKilometers: null,
      insuranceSelected: false,
      insuranceType: null,
      insuranceAmount: null,
      insuranceValuation: null,
      packingSuppliesSelected: true,
      packingSuppliesAmount: 150,
      otherCostSelected: false,
      otherCostAmount: null,
      surchargeSelected: false,
      surchargeAmount: null,
      ferriesSelected: false,
      ferriesAmount: null,
      tipSelected: true,
      tipAmount: 150,
      deposit: 100,
      payment: 100,
      taxes: [
        {
          description: "enc",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      pstChecked: false,
      gstHstChecked: false,
      stopLocationList: [
        {
          'province': "cde"
        }
      ],
    }

    var result = recalculateAllCosts(
      data.moveCostType,
      data.timeStop,
      data.timeBreak,
      data.travel,
      data.timeDiff,
      data.estimationTime,
      data.moveCostHourlyRate,
      data.discount1Selected,
      data.discount1Amount,
      data.discount1Type,
      data.discount2Selected,
      data.discount2Amount,
      data.discount2Type,
      data.discount3Selected,
      data.discount3Amount,
      data.discount3Type,
      data.fuelSelected,
      data.fuelAmount,
      data.fuelType,
      data.fuelKilometers,
      data.insuranceSelected,
      data.insuranceType,
      data.insuranceAmount,
      data.insuranceValuation,
      data.packingSuppliesSelected,
      data.packingSuppliesAmount,
      data.otherCostSelected,
      data.otherCostAmount,
      data.surchargeSelected,
      data.surchargeAmount,
      data.ferriesSelected,
      data.ferriesAmount,
      data.tipSelected,
      data.tipAmount,
      data.deposit,
      data.payment,
      data.taxes,
      data.pstChecked,
      data.gstHstChecked,
      data.stopLocationList
    )
    expect(result["newMoveCost"]).toBe(703.50);
    expect(result["newTotalCost"]).toBe(300);
    expect(result["newBalanceDue"]).toBe(100);
    expect(result["newDiscount1Cost"]).toBe(0);
    expect(result["newDiscount2Cost"]).toBe(0);
    expect(result["newDiscount3Cost"]).toBe(703.50);
    expect(result["newFuelCost"]).toBe(0);
    expect(result["newInsuranceCost"]).toBe(0);
    expect(result["hstTax"]).toBe(0);
    expect(result["pstTax"]).toBe(0);
  });

  test("Houryly Move Cost and Estimation time", () => {
    var data = {
      moveCostType: "Hourly",
      timeStop: "",
      timeBreak: "00:00",
      travel: "00:00",
      timeDiff: 0,
      estimationTime: "01:00",
      moveCostHourlyRate: "200",
      discount1Selected: false,
      discount1Amount: 150.55,
      discount1Type: "Fixed",
      discount2Selected: false,
      discount2Amount: 150,
      discount2Type: "Hourly",
      discount3Selected: false,
      discount3Amount: 100,
      discount3Type: "Percent",
      fuelSelected: false,
      fuelAmount: null,
      fuelType: null,
      fuelKilometers: null,
      insuranceSelected: false,
      insuranceType: null,
      insuranceAmount: null,
      insuranceValuation: null,
      packingSuppliesSelected: false,
      packingSuppliesAmount: 150,
      otherCostSelected: false,
      otherCostAmount: null,
      surchargeSelected: false,
      surchargeAmount: null,
      ferriesSelected: false,
      ferriesAmount: null,
      tipSelected: true,
      tipAmount: 0,
      deposit: 100,
      payment: 0,
      taxes: [
        {
          description: "enc",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      pstChecked: false,
      gstHstChecked: false,
      stopLocationList: [
        {
          'province': "cde"
        }
      ],
    }

    var result = recalculateAllCosts(
      data.moveCostType,
      data.timeStop,
      data.timeBreak,
      data.travel,
      data.timeDiff,
      data.estimationTime,
      data.moveCostHourlyRate,
      data.discount1Selected,
      data.discount1Amount,
      data.discount1Type,
      data.discount2Selected,
      data.discount2Amount,
      data.discount2Type,
      data.discount3Selected,
      data.discount3Amount,
      data.discount3Type,
      data.fuelSelected,
      data.fuelAmount,
      data.fuelType,
      data.fuelKilometers,
      data.insuranceSelected,
      data.insuranceType,
      data.insuranceAmount,
      data.insuranceValuation,
      data.packingSuppliesSelected,
      data.packingSuppliesAmount,
      data.otherCostSelected,
      data.otherCostAmount,
      data.surchargeSelected,
      data.surchargeAmount,
      data.ferriesSelected,
      data.ferriesAmount,
      data.tipSelected,
      data.tipAmount,
      data.deposit,
      data.payment,
      data.taxes,
      data.pstChecked,
      data.gstHstChecked,
      data.stopLocationList
    )
    expect(result["newMoveCost"]).toBe(200);
    expect(result["newTotalCost"]).toBe(210);
    expect(result["newBalanceDue"]).toBe(110);
    expect(result["newDiscount1Cost"]).toBe(0);
    expect(result["newDiscount2Cost"]).toBe(0);
    expect(result["newDiscount3Cost"]).toBe(0);
    expect(result["newFuelCost"]).toBe(0);
    expect(result["newInsuranceCost"]).toBe(0);
    expect(result["hstTax"]).toBe(0);
    expect(result["pstTax"]).toBe(0);
  });

  test("Houryly Move Cost with timestop and taxes", () => {
    var data = {
      moveCostType: "Hourly",
      timeStop: "01:30",
      timeBreak: "01:00",
      travel: "03:00",
      timeDiff: 5,
      estimationTime: "10:00",
      moveCostHourlyRate: "100.50",
      discount1Selected: false,
      discount1Amount: 150.55,
      discount1Type: "Fixed",
      discount2Selected: false,
      discount2Amount: 150,
      discount2Type: "Hourly",
      discount3Selected: true,
      discount3Amount: 100,
      discount3Type: "Percent",
      fuelSelected: false,
      fuelAmount: null,
      fuelType: null,
      fuelKilometers: null,
      insuranceSelected: false,
      insuranceType: null,
      insuranceAmount: null,
      insuranceValuation: null,
      packingSuppliesSelected: true,
      packingSuppliesAmount: 150,
      otherCostSelected: false,
      otherCostAmount: null,
      surchargeSelected: false,
      surchargeAmount: null,
      ferriesSelected: false,
      ferriesAmount: null,
      tipSelected: true,
      tipAmount: 150,
      deposit: 100,
      payment: 100,
      taxes: [
        {
          description: "enc",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      pstChecked: true,
      gstHstChecked: true,
      stopLocationList: [
        {
          'province': "enc"
        }
      ],
    }

    var result = recalculateAllCosts(
      data.moveCostType,
      data.timeStop,
      data.timeBreak,
      data.travel,
      data.timeDiff,
      data.estimationTime,
      data.moveCostHourlyRate,
      data.discount1Selected,
      data.discount1Amount,
      data.discount1Type,
      data.discount2Selected,
      data.discount2Amount,
      data.discount2Type,
      data.discount3Selected,
      data.discount3Amount,
      data.discount3Type,
      data.fuelSelected,
      data.fuelAmount,
      data.fuelType,
      data.fuelKilometers,
      data.insuranceSelected,
      data.insuranceType,
      data.insuranceAmount,
      data.insuranceValuation,
      data.packingSuppliesSelected,
      data.packingSuppliesAmount,
      data.otherCostSelected,
      data.otherCostAmount,
      data.surchargeSelected,
      data.surchargeAmount,
      data.ferriesSelected,
      data.ferriesAmount,
      data.tipSelected,
      data.tipAmount,
      data.deposit,
      data.payment,
      data.taxes,
      data.pstChecked,
      data.gstHstChecked,
      data.stopLocationList
    )
    expect(result["newMoveCost"]).toBe(703.50);
    expect(result["newTotalCost"]).toBe(322.50);
    expect(result["newBalanceDue"]).toBe(122.50);
    expect(result["newDiscount1Cost"]).toBe(0);
    expect(result["newDiscount2Cost"]).toBe(0);
    expect(result["newDiscount3Cost"]).toBe(703.50);
    expect(result["newFuelCost"]).toBe(0);
    expect(result["newInsuranceCost"]).toBe(0);
    expect(result["hstTax"]).toBe(7.50);
    expect(result["pstTax"]).toBe(15);
  });

  test("Houryly Move Cost with timestop, taxes and fuel", () => {
    var data = {
      moveCostType: "Hourly",
      timeStop: "01:30",
      timeBreak: "01:00",
      travel: "03:00",
      timeDiff: 5,
      estimationTime: "10:00",
      moveCostHourlyRate: "100.50",
      discount1Selected: false,
      discount1Amount: 150.55,
      discount1Type: "Fixed",
      discount2Selected: false,
      discount2Amount: 150,
      discount2Type: "Hourly",
      discount3Selected: true,
      discount3Amount: 100,
      discount3Type: "Percent",
      fuelSelected: true,
      fuelAmount: 10,
      fuelType: "% of Move Cost",
      fuelKilometers: null,
      insuranceSelected: false,
      insuranceType: null,
      insuranceAmount: null,
      insuranceValuation: null,
      packingSuppliesSelected: true,
      packingSuppliesAmount: 150,
      otherCostSelected: false,
      otherCostAmount: null,
      surchargeSelected: false,
      surchargeAmount: null,
      ferriesSelected: false,
      ferriesAmount: null,
      tipSelected: true,
      tipAmount: 150,
      deposit: 100,
      payment: 100,
      taxes: [
        {
          description: "enc",
          gst_hst_percent: 5,
          pst_percent: 10
        },
        {
          description: "asu",
          gst_hst_percent: 5,
          pst_percent: 10
        }],
      pstChecked: true,
      gstHstChecked: true,
      stopLocationList: [
        {
          'province': "enc"
        }
      ],
    }

    var result = recalculateAllCosts(
      data.moveCostType,
      data.timeStop,
      data.timeBreak,
      data.travel,
      data.timeDiff,
      data.estimationTime,
      data.moveCostHourlyRate,
      data.discount1Selected,
      data.discount1Amount,
      data.discount1Type,
      data.discount2Selected,
      data.discount2Amount,
      data.discount2Type,
      data.discount3Selected,
      data.discount3Amount,
      data.discount3Type,
      data.fuelSelected,
      data.fuelAmount,
      data.fuelType,
      data.fuelKilometers,
      data.insuranceSelected,
      data.insuranceType,
      data.insuranceAmount,
      data.insuranceValuation,
      data.packingSuppliesSelected,
      data.packingSuppliesAmount,
      data.otherCostSelected,
      data.otherCostAmount,
      data.surchargeSelected,
      data.surchargeAmount,
      data.ferriesSelected,
      data.ferriesAmount,
      data.tipSelected,
      data.tipAmount,
      data.deposit,
      data.payment,
      data.taxes,
      data.pstChecked,
      data.gstHstChecked,
      data.stopLocationList
    )
    expect(result["newMoveCost"]).toBe(703.50);
    expect(result["newTotalCost"]).toBe(396.3675);
    expect(result["newBalanceDue"]).toBe(196.3675);
    expect(result["newDiscount1Cost"]).toBe(0.00);
    expect(result["newDiscount2Cost"]).toBe(0.00);
    expect(result["newDiscount3Cost"]).toBe(703.50);
    expect(result["newFuelCost"]).toBe(70.35000000000001);
    expect(result["newInsuranceCost"]).toBe(0);
    expect(result["hstTax"]).toBe(11.0175);
    expect(result["pstTax"]).toBe(15);
  });


});
