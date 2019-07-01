/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import {
  recalculateMoveCost,
  getTotalHours,
  isGreaterThan24Hours,
  getTotalCost,
  getBalanceDue,
  recalculateAllCosts,
  calculateTotalCost,
  calculateTaxes
} from "../../../../src/utils/screens/Moves/MoveDetailHelper";

describe("recalculateMoveCost", () => {
  test("with no timeStop, case 1", () => {
    var data = {
      hourlyRate: 50,
      startStopDiffTime: 10,
      travelTime: "00:00",
      breakTime: "00:00",
      timeStop: undefined,
      estimationTime: "02:00",
    }
    var expected = 600
    expect(recalculateMoveCost(data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("with no timeStop, case 2", () => {
    var data = {
      hourlyRate: 50,
      startStopDiffTime: 10,
      travelTime: "05:00",
      breakTime: "01:00",
      timeStop: undefined,
      estimationTime: "02:00",
    }
    var expected = 800
    expect(recalculateMoveCost(data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("with timeStop, case 1", () => {
    var data = {
      hourlyRate: 50,
      startStopDiffTime: 10,
      travelTime: "05:00",
      breakTime: "01:00",
      timeStop: "10:15",
      estimationTime: "00:00",
    }
    var expected = 700
    expect(recalculateMoveCost(data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });

  test("with timeStop, case 2", () => {
    var data = {
      hourlyRate: 50,
      startStopDiffTime: 10,
      travelTime: "00:00",
      breakTime: "00:00",
      timeStop: "12:26",
      estimationTime: "02:00",
    }
    var expected = 500
    expect(recalculateMoveCost(data.hourlyRate, data.startStopDiffTime, data.travelTime, data.breakTime, data.timeStop, data.estimationTime)).toBe(expected);
  });
});


describe("recalculateAllCosts", () => {
  test("case 1", () => {
    var data = {
      oldMoveCost: 100,
      moveCostType: 'Hourly',
      oldTotalCost: 200,
      oldBalanceDue: 200,
      timeStop: "12:00",
      timeBreak: "01:00",
      travel: "01:00",
      timeDiff: "1:00",
      estimationTime: "2:00",
      moveCostHourlyRate: "100",
      discount1Selected: true,
      discount1Amount: "10",
      discount1Type: "Hourly",
      discount1: "5",
      discount2Selected: false,
      discount2Amount: 0,
      discount2Type: "",
      discount2: "",
      discount3Selected: false,
      discount3Amount: 0,
      discount3Type: "",
      discount3: "",
      fuelCost: 100,
      fuelType: "Hourly",
      fuelAmount: 200,
      insuranceCost: 0,
      insuranceType: "",
      insuranceAmount: "",
    }

    var expected = { 
        newBalanceDue: "NaN", 
        newDiscount1Cost: 0, 
        newDiscount2Cost: 0, 
        newDiscount3Cost: 100, 
        newFuelCost: 100, 
        newInsuranceCost: 0, 
        newMoveCost: "NaN", 
        newTotalCost: "NaN" 
      }
    expect(recalculateAllCosts(data.oldMoveCost, data.moveCostType, data.oldTotalCost, data.oldBalanceDue, data.timeStop,
      data.timeBreak, data.travel, data.timeDiff, data.estimationTime, data.moveCostHourlyRate,
      data.discount1Selected, data.discount1Amount, data.discount1, data.discount2Selected,
      data.discount2Amount, data.discount2Type, data.discount2, data.discount3Selected, data.discount3Amount, data.discount3Type,
      data.discount3, data.fuelCost, data.fuelCost, data.fuelType, data.fuelAmount, data.insuranceCost, data.insuranceType, data.insuranceAmount
    )).toEqual(expected);
  })
});

describe("getTotalHours", () => {
  test("case 1", () => {
    var data = {
      timeBreak: "01:00",
      travel: "01:00",
      timeDiff: 5
    }
    var expected = 5
    expect(getTotalHours(data.timeBreak, data.travel, data.timeDiff)).toBe(expected);
  });

  test("case 2", () => {
    var data = {
      timeBreak: "05:00",
      travel: "00:00",
      timeDiff: 5
    }
    var expected = 0
    expect(getTotalHours(data.timeBreak, data.travel, data.timeDiff)).toBe(expected);
  });
});

describe("isGreaterThan24Hours", () => {
  test("case 1", () => {
    var data = {
      moveTime: "2019-05-01 15:30:00",
    }
    var expected = "for over 24 hours"
    expect(isGreaterThan24Hours(data.moveTime)).toBe(expected);
  });

  test("case 2", () => {
    var data = {
      moveTime: new Date(),
    }
    var expected = ""
    expect(isGreaterThan24Hours(data.moveTime)).toBe(expected);
  });

  test("case 3", () => {
    var data = {
      moveTime: "2019-05-04 23:20:00",
    }
    var expected = "for over 24 hours"
    expect(isGreaterThan24Hours(data.moveTime)).toBe(expected);
  });
});


describe("getTotalCost", () => {
  test("case 1", () => {
    var data = {
      newTotalCost: 100,
      oldMoveCost: 50,
      newMoveCost: 100
    }

    var expected = 150
    expect(getTotalCost(data.newMoveCost, data.oldMoveCost, data.newMoveCost)).toBe(expected)
  });

  test("case 2", () => {
    var data = {
      newTotalCost: 100,
      oldMoveCost: '',
      newMoveCost: 100
    }

    var expected = 200
    expect(getTotalCost(data.newMoveCost, data.oldMoveCost, data.newMoveCost)).toBe(expected)
  });

});


describe("getBalanceDue", () => {
  test("case 1", () => {
    var data = {
      balanceDue: 100,
      oldTotalCost: 50,
      newTotalCost: 100
    }

    var expected = 150
    expect(getBalanceDue(data.balanceDue, data.oldTotalCost, data.newTotalCost)).toBe(expected)
  });
});


