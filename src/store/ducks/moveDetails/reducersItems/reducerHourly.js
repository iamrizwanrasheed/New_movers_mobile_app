import produce from "immer";
import INITIAL_STATE from "../initial_state";

const set_cost_hourly_start_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      hourlyRate,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCost,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...state.data,
      money: {
        ...state.data.money,
        move_cost: {
          ...state.data.money.move_cost,
          move_cost: moveCost,
          hourly_rate: hourlyRate
        },
        discount: {
          ...state.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...state.data.money.fuel,
          fuel_cost: fuelCost
        },
        insurance: {
          ...state.data.money.insurance,
          insurance_cost: insuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: stairChargeCost
        }
      },
      move: {
        ...state.data.move,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };
    draft.updating = false;
  });

const set_cost_hourly_stop_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      newMoveCost,
      newDiscount1Cost,
      newDiscount2Cost,
      newDiscount3Cost,
      newFuelCost,
      newInsuranceCost,
      newStairChargeCost,
      newTotalCost,
      newBalanceDue,
      timeStop,
      subStage,
      response,
      hstTax,
      pstTax,
      hours
    } = action.data;

    draft.data = {
      ...draft.data,
      sub_stage: subStage,
      color: response.color,
      money: {
        ...draft.data.money,
        stop_time: timeStop,
        move_cost: {
          ...draft.data.money.move_cost,
          stop: timeStop,
          hours,
          move_cost: newMoveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: newDiscount1Cost,
          discount2: newDiscount2Cost,
          discount3: newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: newInsuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: newStairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: newTotalCost,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };
    draft.updating = false;
  });

const set_cost_hourly_break_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      newMoveCost,
      newDiscount1Cost,
      newDiscount2Cost,
      newDiscount3Cost,
      newFuelCost,
      newInsuranceCost,
      newStairChargeCost,
      newTotalCost,
      newBalanceDue,
      timeBreak,
      // response,
      hstTax,
      pstTax,
      hours
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: newMoveCost,
          hours,
          breaks: timeBreak
        },
        discount: {
          ...draft.data.money.discount,
          discount: newDiscount1Cost,
          discount2: newDiscount2Cost,
          discount3: newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: newInsuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: newStairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: newTotalCost,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_cost_hourly_minimum_total_time_data_success = (
  state = INITIAL_STATE,
  action
) =>
  produce(state, draft => {
    const {
      newMoveCost,
      newDiscount1Cost,
      newDiscount2Cost,
      newDiscount3Cost,
      newFuelCost,
      newInsuranceCost,
      newStairChargeCost,
      newTotalCost,
      newBalanceDue,
      minimumTotalTime,
      // response,
      hstTax,
      pstTax,
      hours
    } = action.data;

    data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: newMoveCost,
          hours,
          minimum_time: minimumTotalTime
        },
        discount: {
          ...draft.data.money.discount,
          discount: newDiscount1Cost,
          discount2: newDiscount2Cost,
          discount3: newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: newInsuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: newStairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: newTotalCost,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_estimation_time_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      newMoveCost,
      newDiscount1Cost,
      newDiscount2Cost,
      newDiscount3Cost,
      newFuelCost,
      newInsuranceCost,
      newStairChargeCost,
      newTotalCost,
      newBalanceDue,
      estimatedWorkTime,
      // response,
      hstTax,
      pstTax,
      hours
    } = action.data;

    draft.data = {
      ...draft.data,
      when: {
        ...draft.data.when,
        details: {
          ...draft.data.details,
          estimation_time: estimatedWorkTime
        }
      },
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: newMoveCost,
          hours
        },
        discount: {
          ...draft.data.money.discount,
          discount: newDiscount1Cost,
          discount2: newDiscount2Cost,
          discount3: newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: newInsuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: newStairChargeCost
        }
      },
      move: {
        ...state.data.move,
        total_cost: newTotalCost,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_cost_hourly_travel_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      // item,
      newMoveCost,
      newDiscount1Cost,
      newDiscount2Cost,
      newDiscount3Cost,
      newFuelCost,
      newInsuranceCost,
      newStairChargeCost,
      newTotalCost,
      newBalanceDue,
      timeTravel,
      // response,
      hstTax,
      pstTax,
      hours
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: newMoveCost,
          hours,
          travel: timeTravel
        },
        discount: {
          ...draft.data.money.discount,
          discount: newDiscount1Cost,
          discount2: newDiscount2Cost,
          discount3: newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: newInsuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: newStairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: newTotalCost,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_move_hourly_rate_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      hourlyRate,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostCalculateThreePercent,
      totalCostCalculateFiveSeniorsPercent,
      totalCostCalculateTenMidMonthPercent,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
      // timeDiffFormatted
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost,
          hourly_rate: hourlyRate
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost,
          discountthree_p_cash_discount: totalCostCalculateThreePercent,
          discountfive_p_seniors_discount: totalCostCalculateFiveSeniorsPercent,
          discountten_p_mid_month_discount: totalCostCalculateTenMidMonthPercent
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: insuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          stair_charge_cost: stairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

export {
  set_cost_hourly_start_data_success,
  set_cost_hourly_stop_data_success,
  set_cost_hourly_break_data_success,
  set_cost_hourly_minimum_total_time_data_success,
  set_estimation_time_data_success,
  set_cost_hourly_travel_data_success,
  set_move_hourly_rate_success
};
