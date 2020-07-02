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
  calculateStairChargeCost,
  getTotalHoursForShow
  // recalculateAllCosts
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
    const data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimatedWorkTime: "05:00",
      minimumTotalTime: "01:00",
      timeDiff: 0
    };

    const expected = 6;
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
    const data = {
      breakTime: "01:00",
      travelTime: "02:00",
      estimatedWorkTime: "05:00",
      minimumTotalTime: "10:00",
      timeDiff: 0
    };

    const expected = 10;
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

  test("show TOTAL TIME first option", () => {
    const data = {
      breakTime: "00:00",
      travelTime: "04:03",
      estimatedWorkTime: "01:00",
      minimumTotalTime: "00:00",
      timeDiff: "01:03"
    };

    const expected = "05:06";
    expect(
      getTotalHoursForShow(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });

  test("show TOTAL TIME second option", () => {
    const data = {
      breakTime: "00:00",
      travelTime: "04:03",
      estimatedWorkTime: "01:00",
      minimumTotalTime: "00:00",
      timeDiff: "01:01"
    };

    const expected = "05:04";
    expect(
      getTotalHoursForShow(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });

  test("show TOTAL TIME third option", () => {
    const data = {
      breakTime: "00:00",
      travelTime: "04:03",
      estimatedWorkTime: "01:00",
      minimumTotalTime: "00:00",
      timeDiff: "01:04"
    };

    const expected = "05:07";
    expect(
      getTotalHoursForShow(
        data.breakTime,
        data.travelTime,
        data.estimatedWorkTime,
        data.minimumTotalTime,
        data.timeDiff
      )
    ).toBe(expected);
  });

  test("show TOTAL TIME fourth option", () => {
    const data = {
      breakTime: "01:10",
      travelTime: "01:03",
      estimatedWorkTime: "07:15",
      minimumTotalTime: "00:07",
      timeDiff: "01:20"
    };

    const expected = "01:13";
    expect(
      getTotalHoursForShow(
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
    const data = {
      moveCostType: "Hourly",
      hourlyRate: 119,
      moveCargoWeight: 0,
      totalHours: 10
    };

    const expected = 1190;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is Flat", () => {
    const data = {
      moveCostType: "Flat",
      hourlyRate: 119,
      moveCargoWeight: 0,
      totalHours: 10
    };

    const expected = 119;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is Hourly", () => {
    const data = {
      moveCostType: "Hourly",
      hourlyRate: 119,
      moveCargoWeight: 0,
      totalHours: 10
    };

    const expected = 1190;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is Empty", () => {
    const data = {
      moveCostType: "",
      hourlyRate: 119,
      moveCargoWeight: 0,
      totalHours: 10
    };

    const expected = 1190;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Hourly Rate is 0", () => {
    const data = {
      moveCostType: "Hourly",
      hourlyRate: 0,
      moveCargoWeight: 0,
      totalHours: 10
    };

    const expected = 0;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is $ Per Pound", () => {
    const data = {
      moveCostType: "$ Per Pound",
      hourlyRate: 5,
      moveCargoWeight: 5,
      totalHours: 10
    };

    const expected = 25;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is 1 Mover Hourly", () => {
    const data = {
      moveCostType: "1 Mover Hourly",
      hourlyRate: 5,
      moveCargoWeight: 5,
      totalHours: 10
    };

    const expected = 50;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is 2 Mover Hourly", () => {
    const data = {
      moveCostType: "2 Mover Hourly",
      hourlyRate: 5,
      moveCargoWeight: 5,
      totalHours: 20
    };

    const expected = 100;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is 3 Mover Hourly", () => {
    const data = {
      moveCostType: "3 Mover Hourly",
      hourlyRate: 5,
      moveCargoWeight: 5,
      totalHours: 30
    };

    const expected = 150;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
    ).toBe(expected);
  });

  test("Move Cost Type is 3+ Mover Hourly", () => {
    const data = {
      moveCostType: "3+ Mover Hourly",
      hourlyRate: 5,
      moveCargoWeight: 5,
      totalHours: 1
    };

    const expected = 5;
    expect(
      calculateMoveCost(
        data.moveCostType,
        data.hourlyRate,
        data.moveCargoWeight,
        data.totalHours
      )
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
      // data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      // data.totalPacking,
      data.totalCost
    );
    expect(result.taxCost).toBe(25);
    expect(result.hstTax).toBe(25);
    // expect(result.pstTax).toBe(15);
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
      // data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      // data.totalPacking,
      data.totalCost
    );
    expect(result.taxCost).toBe(25);
    expect(result.hstTax).toBe(25);
    // expect(result.pstTax).toBe(0);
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
    const result = calculateTaxes(
      // data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      // data.totalPacking,
      data.totalCost
    );
    expect(result.taxCost).toBe(0);
    expect(result.hstTax).toBe(0);
    // expect(result.pstTax).toBe(0);
  });

  test("no country match", () => {
    const data = {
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
    const result = calculateTaxes(
      // data.pstChecked,
      data.gstHstChecked,
      data.taxes,
      data.whereProvince,
      // data.totalPacking,
      data.totalCost
    );
    expect(result.taxCost).toBe(0);
    expect(result.hstTax).toBe(0);
    // expect(result.pstTax).toBe(0);
  });
});

describe("TOTAL COST CALCULATION", () => {
  test("Empty test", () => {});
});

describe("STAIR CHANGE CALCULATION", () => {
  test("Obtain the parameters of stair charge and calculate as estimated", () => {
    const data = {
      stairChargeAmount: 100,
      stairChargeType: "Per Stair",
      stairChargeStairs: 5
    };

    const result = calculateStairChargeCost(
      data.stairChargeAmount,
      data.stairChargeType,
      data.stairChargeStairs
    );

    const expected = 500;
    expect(result).toBe(expected);
  });

  test("simulate lack of type parameter", () => {
    const data = {
      stairChargeAmount: 100,
      stairChargeType: null,
      stairChargeStairs: 5
    };

    const result = calculateStairChargeCost(
      data.stairChargeAmount,
      data.stairChargeType,
      data.stairChargeStairs
    );

    const expected = 0;
    expect(result).toBe(expected);
  });
});
