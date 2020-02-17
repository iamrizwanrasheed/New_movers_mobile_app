import produce from "immer";
import INITIAL_STATE from "../initial_state";

const set_cost_hourly_start_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      sub_stage: action.data.subStage,
      color: action.data.response.color,
      money: {
        ...draft.data.money,
        start_time: action.data.timeStart,
        move_cost: {
          ...draft.data.money.move_cost,
          start: action.data.timeStart,
          hours: action.data.hours,
          move_cost: action.data.newMoveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.newDiscount1Cost,
          discount2: action.data.newDiscount2Cost,
          discount3: action.data.newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.newInsuranceCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };
    draft.updating = false;
  });

const set_cost_hourly_stop_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      sub_stage: action.data.subStage,
      color: action.data.response.color,
      money: {
        ...draft.data.money,
        stop_time: action.data.timeStop,
        move_cost: {
          ...draft.data.money.move_cost,
          stop: action.data.timeStop,
          hours: action.data.hours,
          move_cost: action.data.newMoveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.newDiscount1Cost,
          discount2: action.data.newDiscount2Cost,
          discount3: action.data.newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.newInsuranceCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };
    draft.updating = false;
  });

const set_cost_hourly_break_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.newMoveCost,
          hours: action.data.hours,
          breaks: action.data.timeBreak
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.newDiscount1Cost,
          discount2: action.data.newDiscount2Cost,
          discount3: action.data.newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.newInsuranceCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_cost_hourly_minimum_total_time_data_success = (
  state = INITIAL_STATE,
  action
) =>
  produce(state, draft => {
    data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.newMoveCost,
          hours: action.data.hours,
          minimum_time: action.data.minimumTotalTime
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.newDiscount1Cost,
          discount2: action.data.newDiscount2Cost,
          discount3: action.data.newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.newInsuranceCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_estimation_time_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      when: {
        ...draft.data.when,
        details: {
          ...draft.data.details,
          estimation_time: action.data.estimatedWorkTime
        }
      },
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.newMoveCost,
          hours: action.data.hours
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.newDiscount1Cost,
          discount2: action.data.newDiscount2Cost,
          discount3: action.data.newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.newInsuranceCost
        }
      },
      move: {
        ...state.data.move,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_cost_hourly_travel_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.newMoveCost,
          hours: action.data.hours,
          travel: action.data.timeTravel
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.newDiscount1Cost,
          discount2: action.data.newDiscount2Cost,
          discount3: action.data.newDiscount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.newFuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.newInsuranceCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_move_hourly_rate_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost,
          hourly_rate: action.data.value
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.discount1Cost,
          discount2: action.data.discount2Cost,
          discount3: action.data.discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: action.data.fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_cost: action.data.insuranceCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.balanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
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
