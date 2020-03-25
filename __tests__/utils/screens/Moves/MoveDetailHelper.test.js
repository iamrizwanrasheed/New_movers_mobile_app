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
  recalculateAllCosts
} from "../../../../src/utils/screens/Moves/MoveDetailHelper";

describe("TOTAL HOURS", () => {
  test("Get total hours when TOTAL TIME is greater than MINIMUM TOTAL TIME", () => {
    const data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimatedWorkTime: "01:00",
      minimumTotalTime: "01:00",
      timeDiff: 10
    };

    const expected = 11;
    expect(
      getTotalHours(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });

  test("Get total hours when TOTAL TIME is less than MINIMUM TOTAL TIME", () => {
    const data = {
      breakTime: "00:00",
      travelTime: "00:00",
      estimatedWorkTime: "01:00",
      minimumTotalTime: "20:00",
      timeDiff: 10
    };

    const expected = 20;
    expect(
      getTotalHours(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });

  test("Get total hours when TIMEDIFF (start, stop) is less than 0 and the TOTAL HOURS is greater than MINIMUM TOTAL TIME", () => {
    var data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimatedWorkTime: "05:00",
      minimumTotalTime: "01:00",
      timeDiff: 0
    };

    var expected = 6;
    expect(
      getTotalHours(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });

  test("Get total hours when TIMEDIFF (start, stop) is less than 0 and the TOTAL HOURS is less than MINIMUM TOTAL TIME", () => {
    var data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimatedWorkTime: "05:00",
      minimumTotalTime: "10:00",
      timeDiff: 0
    };

    var expected = 10;
    expect(
      getTotalHours(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });
});

describe("MOVE COST CALCULATION", () => {
  test("Move Cost Type is Hourly", () => {
    var data = {
      moveCostType: "Hourly",
      hourlyRate: 119,
      totalHours: 10
    };
    var expected = 1190;
    expect(
      calculateMoveCost(data.moveCostType, data.hourlyRate, data.totalHours)
    ).toBe(expected);
  });

  test("Move Cost Type is Flat", () => {
    var data = {
      moveCostType: "Flat",
      hourlyRate: 119,
      totalHours: 10
    };
    var expected = 119;
    expect(
      calculateMoveCost(data.moveCostType, data.hourlyRate, data.totalHours)
    ).toBe(expected);
  });

  test("Move Cost Type is Empty", () => {
    var data = {
      moveCostType: "",
      hourlyRate: 119,
      totalHours: 10
    };
    var expected = 1190;
    expect(
      calculateMoveCost(data.moveCostType, data.hourlyRate, data.totalHours)
    ).toBe(expected);
  });

  test("Hourly Rate is 0", () => {
    var data = {
      moveCostType: "Hourly",
      hourlyRate: 0,
      totalHours: 10
    };
    var expected = 0;
    expect(
      calculateMoveCost(data.moveCostType, data.hourlyRate, data.totalHours)
    ).toBe(expected);
  });
});

describe("DISCOUNTS CALCULATION", () => {
  test("Flat discount", () => {
    const data = {
      discountSelected: true,
      discountAmount: 100,
      discountType: "Flat",
      moveCost: 100,
      totalHours: 10
    };
    const expected = 100;
    expect(
      calculateDiscount(
        data.discountSelected,
        data.discountAmount,
        data.discountType,
        data.moveCost,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Hourly discount", () => {
    const data = {
      discountSelected: true,
      discountAmount: 100,
      discountType: "Hourly",
      moveCost: 100,
      totalHours: 10
    };
    const expected = 1000;
    expect(
      calculateDiscount(
        data.discountSelected,
        data.discountAmount,
        data.discountType,
        data.moveCost,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Percent discount", () => {
    const data = {
      discountSelected: true,
      discountAmount: 100,
      discountType: "Percent",
      moveCost: 100,
      totalHours: 10
    };
    const expected = 100;
    expect(
      calculateDiscount(
        data.discountSelected,
        data.discountAmount,
        data.discountType,
        data.moveCost,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Discount not selected", () => {
    const data = {
      discountSelected: false,
      discountAmount: 100,
      discountType: "Percent",
      moveCost: 100,
      totalHours: 10
    };
    const expected = 0;
    expect(
      calculateDiscount(
        data.discountSelected,
        data.discountAmount,
        data.discountType,
        data.moveCost,
        data.totalHours
      )
    ).toBe(expected);
  });
});

describe("FUEL COST CALCULATION", () => {
  test("Fixed", () => {
    const data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "Fixed",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 100;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });

  test("$/Km", () => {
    const data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "$/Km",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 1000;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });

  test("% of Move Cost", () => {
    const data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 100;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });

  test("Fuel not selected", () => {
    const data = {
      fuelSelected: false,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 0;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });
});

describe("INSURANCE CALCULATION", () => {
  test("Fixed", () => {
    const data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "Fixed",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 100;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });

  test("$/Km", () => {
    const data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "$/Km",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 1000;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });

  test("% of Move Cost", () => {
    const data = {
      fuelSelected: true,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 100;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });

  test("Insurance not selected", () => {
    const data = {
      fuelSelected: false,
      fuelAmount: 100,
      fuelType: "% of Move Cost",
      moveCost: 100,
      kilometers: 10
    };
    const expected = 0;
    expect(
      calculateFuelCost(
        data.fuelSelected,
        data.fuelAmount,
        data.fuelType,
        data.moveCost,
        data.kilometers
      )
    ).toBe(expected);
  });
});

describe("TAXES CALCULATION", () => {
  test("pstChecked", () => {
    const data = {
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
        }
      ],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    };
    const result = calculateTaxes(
      data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      data.totalPacking,
      data.totalCost
    );
    expect(result.taxCost).toBe(40);
    expect(result.hstTax).toBe(25);
    expect(result.pstTax).toBe(15);
  });

  test("pstNotChecked", () => {
    const data = {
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
        }
      ],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    };
    const result = calculateTaxes(
      data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      data.totalPacking,
      data.totalCost
    );
    expect(result.taxCost).toBe(25);
    expect(result.hstTax).toBe(25);
    expect(result.pstTax).toBe(0);
  });

  test("gstHstpstNotChecked", () => {
    const data = {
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
        }
      ],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    };
    var result = calculateTaxes(
      data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      data.totalPacking,
      data.totalCost
    );
    expect(result["taxCost"]).toBe(0);
    expect(result["hstTax"]).toBe(0);
    expect(result["pstTax"]).toBe(0);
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
        }
      ],
      whereProvince: "cde",
      totalPacking: 150,
      totalCost: 500
    };
    var result = calculateTaxes(
      data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      data.totalPacking,
      data.totalCost
    );
    expect(result["taxCost"]).toBe(0);
    expect(result["hstTax"]).toBe(0);
    expect(result["pstTax"]).toBe(0);
  });
});

describe("TOTAL COST CALCULATION", () => {
  test("Empty test", () => {});
});
