/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import {
  calculateMoveCost,
  calculateDiscount,
  calculateFuelCost,
  getTotalHours,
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
    var expected = "50.00"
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
    var expected = "300.00"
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
    var expected = "200.00"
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
    var expected = "0.00"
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
    var expected = "0.00"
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
    var expected = "100.00"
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
    var expected = "1000.00"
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
    var expected = "100.00"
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
    var expected = "0.00"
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
    var expected = "100.00"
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
    var expected = "1000.00"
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
    var expected = "100.00"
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
    var expected = "0.00"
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
    var expected = "100.00"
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
    var expected = "1000.00"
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
    var expected = "100.00"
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
    var expected = "0.00"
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

  });

  test("pstNotChecked", () => {

  });

  test("gstHstChecked", () => {

  });

  test("gstHstNotChecked", () => {

  });
});

describe("recalculateAllCosts", () => {

});
