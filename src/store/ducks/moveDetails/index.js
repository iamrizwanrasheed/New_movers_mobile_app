/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  move_details_request: ["data"],
  move_details_success: ["data"],
  move_details_error: ["error"],
  move_details_failure: ["reason"],
  //
  move_details_update_data: ["data"],
  move_details_update_data_failure: ["data"],
  move_details_update_data_error: ["data"],
  //
  move_details_update_request: ["data"],
  move_details_update_success: ["data"],
  move_details_update_error: ["error"],
  move_details_update_failure: ["reason"],
  move_details_update_charges_success: ["data"],
  set_payment_amount_data_success: ["data"],
  //
  set_confirm_data_request: ["moveRecordId"],
  set_confirm_data_success: ["response"],
  //
  set_costs_selected_request: ["data"],
  //
  set_costs_selected_success: ["data"],
  set_cost_hourly_start_data_success: ["data"],
  set_cost_hourly_stop_data_success: ["data"],
  set_cost_hourly_break_data_success: ["data"],
  set_cost_hourly_minimum_total_time_data_success: ["data"],
  set_estimation_time_data_success: ["data"],
  set_cost_hourly_travel_data_success: ["data"],
  update_move_cost_type_success: ["data"],
  update_move_hourly_rate_success: ["data"],
  set_discount_type1_success: ["data"],
  set_discount_amount1_success: ["data"],
  set_discount_notes1_success: ["data"],
  set_discount_type2_success: ["data"],
  set_discount_amount2_success: ["data"],
  set_discount_notes2_success: ["data"],
  set_discount_type3_success: ["data"],
  set_discount_amount3_success: ["data"],
  set_fuel_type_success: ["data"],
  set_fuel_amount_success: ["data"],
  set_fuel_kilometers_success: ["data"],
  set_insurance_type_success: ["data"],
  set_insurance_amount_success: ["data"],
  set_insurance_valuation_success: ["data"],
  set_discount_notes3_success: ["data"],
  set_packing_amount_data_success: ["data"],
  set_deposit_success: ["data"],
  set_gst_tax_checked_success: ["data"],
  set_pst_tax_checked_success: ["data"],
  set_other_cost_amount_data_success: ["data"],
  set_surcharge_cost_amount_data_success: ["data"],
  set_tip_amount_data_success: ["data"],
  set_payment_type_data_success: [""],
  set_payment_amount_data_success: ["data"],
  set_deposit_amount_success: ["data"],
  set_settlement_amount_data_success: ["data"],
  set_ferry_amount_success: ["data"],
  set_complete_stage_data_success: ["data"],
  set_send_invoice_stage_data_success: ["data"],
  get_payment_state_data_success: ["data"],
  // calls
  call_set_confirm_data_request: ["data"],
  call_set_confirm_data_success: ["data"],
  call_set_costs_selected_request: ["data"],
  call_set_costs_selected_success: ["data"],
  call_set_cost_hourly_start_data_success: ["data"],
  call_set_cost_hourly_stop_data_success: ["data"],
  call_set_cost_hourly_break_data_success: ["data"],
  call_set_cost_hourly_minimum_total_time_data_success: ["data"],
  call_set_estimation_time_data_success: ["data"],
  call_set_cost_hourly_travel_data_success: ["data"],
  call_update_move_cost_type_success: ["data"],
  call_update_move_hourly_rate_success: ["data"],
  call_set_discount_type1_success: ["data"],
  call_set_discount_amount1_success: ["data"],
  call_set_discount_notes1_success: ["data"],
  call_set_discount_type2_success: ["data"],
  call_set_discount_amount2_success: ["data"],
  call_set_discount_notes2_success: ["data"],
  call_set_discount_type3_success: ["data"],
  call_set_discount_amount3_success: ["data"],
  call_set_fuel_type_success: ["data"],
  call_set_fuel_amount_success: ["data"],
  call_set_fuel_kilometers_success: ["data"],
  call_set_insurance_type_success: ["data"],
  call_set_insurance_amount_success: ["data"],
  call_set_insurance_valuation_success: ["data"],
  call_set_discount_notes3_success: ["data"],
  call_set_packing_amount_data_success: ["data"],
  call_set_deposit_success: ["data"],
  call_set_gst_tax_checked_success: ["data"],
  call_set_pst_tax_checked_success: ["data"],
  call_set_other_cost_amount_data_success: ["data"],
  call_set_surcharge_cost_amount_data_success: ["data"],
  call_set_tip_amount_data_success: ["data"],
  call_set_settlement_amount_data_success: ["data"],
  call_set_ferry_amount_success: ["data"],
  call_set_complete_stage_data_success: ["data"],
  call_set_send_invoice_stage_data_success: ["data"],
  call_get_payment_state_data_success: ["data"]
});

const move_details_request = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.data = [];
    draf.isFetching = true;
  });

const move_details_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.data = action.data;
    draf.isFetching = false;
    draf.error = null;
  });

const move_details_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.error = action.error;
    draf.isFetching = false;
  });

const move_details_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.error = "Server Error";
    draf.isFetching = false;
  });

//

const move_details_update_data = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.updating = true;
  });

const move_details_update_data_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.error = "Server Error";
    draf.updating = false;
  });

const move_details_update_data_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draf.error = action.error;
    draf.updating = false;
  });

// const move_details_update_request = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});

// const move_details_update_success = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});

// const move_details_update_error = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});

// const move_details_update_failure = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});

const move_details_update_charges_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.updating = false;
  });

const set_payment_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        balance_due: action.data.newBalanceDue
      },
      money: {
        ...draft.data.money,
        payment: action.data.newPayment
      },
      payment: {
        ...draft.data.payment,
        type_payment: action.data.paymentTypeSelected,
        receiver: action.data.receiverSelected
      }
    };

    draft.updating = false;
  });

const set_confirm_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      color: action.data.response.color,
      move: action.data.response.move,
      permissions: action.data.response.permissions
    };

    draft.updating = false;
  });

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

const update_move_cost_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          cost_type: action.data.value,
          hours: action.data.timeDiffFormatted,
          move_cost: action.data.moveCost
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

const update_move_hourly_rate_success = (state = INITIAL_STATE, action) =>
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

const set_discount_type1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount_type: action.data.discountType,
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

const set_discount_amount1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          amount: action.data.discountAmount,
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

const set_discount_notes1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        discount: {
          ...draft.data.money.discount,
          notes: action.data.discountNote
        }
      }
    };

    draft.updating = false;
  });

const set_discount_type2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount_type2: action.data.discountType,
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

const set_discount_amount2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          amount2: action.data.discountAmount,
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

const set_discount_notes2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        discount: {
          ...draft.data.money.discount,
          notes2: action.data.discountNote
        }
      }
    };

    draft.updating = false;
  });

const set_discount_type3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount_type3: action.data.discountType,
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

const set_discount_amount3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          amount3: action.data.discountAmount,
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

const set_discount_notes3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        discount: {
          ...draft.data.money.discount,
          notes3: action.data.discountNote
        }
      }
    };

    draft.updating = false;
  });

const set_fuel_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.discount1Cost,
          discount2: action.data.discount2Cost,
          discount3: action.data.discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_type: action.data.fuelType,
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

const set_fuel_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.discount1Cost,
          discount2: action.data.discount2Cost,
          discount3: action.data.discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          amount: action.data.fuelAmount,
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

const set_fuel_kilometers_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: action.data.discount1Cost,
          discount2: action.data.discount2Cost,
          discount3: action.data.discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          kilometers: action.data.fuelKilometers,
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

const set_insurance_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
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
          insurance_type: action.data.insuranceType,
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

const set_insurance_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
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
          amount: action.data.insuranceAmount,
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

const set_insurance_valuation_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: action.data.moveCost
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
          valuation: action.data.insuranceValuation,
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

const set_costs_selected_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        packing_selected: action.data.packingSelected,
        other_cost_selected: action.data.otherCostSelected,
        surchage_selected: action.data.surchargeSelected,
        tip_selected: action.data.tipSelected,
        fuel_cost_selected: action.data.fuelSelected,
        ferries_selected: action.data.ferriesSelected,
        settlement_selected: action.data.settlementSelected,
        insurance_selected: action.data.insuranceSelected,
        discount_selected: action.data.discount1Selected,
        discount2_selected: action.data.discount2Selected,
        discount3_selected: action.data.discount3Selected,
        total_cost: action.data.newTotalCost,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.gstHst,
        pst: action.data.pst
      },
      money: {
        ...draft.data.money,
        packing_supplies: {
          ...draft.data.money.packing_supplies,
          total_packing: action.data.packingCost
        },
        other_cost: {
          ...draft.data.money.other_cost,
          other_cost: action.data.otherCost
        },
        surcharge: {
          ...draft.data.money.surcharge,
          surcharge: action.data.surchargeCost
        },
        tip: {
          ...draft.data.money.tip,
          amount: action.data.tipAmount,
          tip_cost: action.data.tipAmount
        },
        ferries: {
          ...draft.data.money.ferries,
          amount: action.data.ferriesAmount,
          ferry_cost: action.data.ferriesAmount
        },
        settlement: {
          ...draft.data.money.settlement,
          amount: action.data.settlementAmount
        },
        fuel: {
          ...draft.data.money.fuel,
          amount: action.data.fuelAmount,
          kilometers: action.data.fuelKilometers,
          fuel_type: action.data.fuelType,
          fuel_cost: action.data.fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          amount: action.data.insuranceAmount,
          insurance_type: action.data.insuranceType,
          valuation: action.data.insuranceValuation,
          insurance_cost: action.data.insuranceCost
        },
        discount: {
          ...draft.data.money.discount,
          discount_type: action.data.discount1Type,
          amount: action.data.discount1Amount,
          discount: action.data.discount1Cost,
          discount_type2: action.data.discount2Type,
          amount2: action.data.discount2Amount,
          discount2: action.data.discount2Cost,
          discount_type3: action.data.discount3Type,
          amount3: action.data.discount3Amount,
          discount3: action.data.discount3Cost
        }
      }
    };
    draft.updating = false;
  });

const set_packing_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        packing_supplies: {
          ...draft.data.money.packing_supplies,
          total_packing: action.data.newPackingCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_other_cost_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        other_cost: {
          ...draft.data.money.other_cost,
          other_cost: action.data.newOtherCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_surcharge_cost_amount_data_success = (
  state = INITIAL_STATE,
  action
) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        surcharge: {
          ...draft.data.money.surcharge,
          surcharge: action.data.newSurchargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_ferry_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        ferries: {
          ...draft.data.money.ferries,
          amount: action.data.ferryAmount,
          ferry_cost: action.data.ferryAmount
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_tip_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        tip: {
          ...draft.data.money.tip,
          tip_cost: action.data.tipAmount,
          amount: action.data.tipAmount
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_settlement_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        settlement: {
          ...draft.data.money.settlement,
          amount: action.data.settlementAmount
        }
      },
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.newBalanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax
      }
    };

    draft.updating = false;
  });

const set_payment_type_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.updating = false;
  });

const set_payment_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        balance_due: action.data.newBalanceDue
      },
      money: {
        ...draft.data.money,
        payment: action.data.newPayment
      },
      payment: {
        ...draft.data.payment,
        type_payment: action.data.paymentTypeSelected,
        receiver: action.data.receiverSelected
      }
    };
    draft.updating = false;
  });

const set_deposit_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        balance_due: action.data.balanceDue
      },
      money: {
        ...draft.data.money,
        desposit: action.data.depositAmount
      }
    };
    draft.updating = false;
  });

const set_gst_tax_checked_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.balanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax,
        gst_hst_checked: action.data.gstTaxChecked
      }
    };

    draft.updating = false;
  });

const set_pst_tax_checked_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        total_cost: action.data.totalCostWithTaxes,
        balance_due: action.data.balanceDue,
        gst_hst: action.data.hstTax,
        pst: action.data.pstTax,
        pst_checked: action.data.pstTaxChecked
      }
    };

    draft.updating = false;
  });

const set_complete_stage_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...draft.data,
      stage: action.data.response.stage,
      sub_stage: action.data.response.sub_stage,
      color: action.data.response.color
    };
  });

const set_send_invoice_stage_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = {
      ...state.data,
      stage: action.data.response.stage,
      sub_stage: action.data.response.sub_stage,
      color: action.data.response.color
    };
  });

const get_payment_state_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.payment = action.data;
  });

// const set_deposit_success = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});

export default createReducer(INITIAL_STATE, {
  // [Types.MOVE_DETAILS_REQUEST]: move_details_request,
  [Types.MOVE_DETAILS_SUCCESS]: move_details_success,
  [Types.MOVE_DETAILS_ERROR]: move_details_error,
  [Types.MOVE_DETAILS_FAILURE]: move_details_failure,
  //
  [Types.MOVE_DETAILS_UPDATE_DATA]: move_details_update_data,
  [Types.MOVE_DETAILS_UPDATE_DATA_FAILURE]: move_details_update_data_failure,
  [Types.MOVE_DETAILS_UPDATE_DATA_ERROR]: move_details_update_data_error,

  // [Types.MOVE_DETAILS_REQUEST]: move_details_update_request,

  [Types.MOVE_DETAILS_CHARGES_SUCCESS]: move_details_update_charges_success,
  [Types.SET_PAYMENT_AMOUNT_DATA_SUCCESS]: set_payment_amount_data_success,
  //
  [Types.SET_CONFIRM_DATA_SUCCESS]: set_confirm_data_success,
  [Types.SET_COSTS_SELECTED_SUCCESS]: set_costs_selected_success,
  [Types.SET_COST_HOURLY_START_DATA_SUCCESS]: set_cost_hourly_start_data_success,
  [Types.SET_COST_HOURLY_STOP_DATA_SUCCESS]: set_cost_hourly_stop_data_success,
  [Types.SET_COST_HOURLY_BREAK_DATA_SUCCESS]: set_cost_hourly_break_data_success,
  [Types.SET_COST_HOURLY_MINIMUM_TOTAL_TIME_DATA_SUCCESS]: set_cost_hourly_minimum_total_time_data_success,
  [Types.SET_ESTIMATION_TIME_DATA_SUCCESS]: set_estimation_time_data_success,
  [Types.SET_HOURLY_TRAVEL_DATA_SUCCESS]: set_cost_hourly_travel_data_success,
  [Types.UPDATE_MOVE_COST_TYPE_SUCCESS]: update_move_cost_type_success,
  [Types.UPDATE_MOVE_HOURLY_RATE_SUCCESS]: update_move_hourly_rate_success,
  [Types.SET_DISCOUNT_TYPE1_SUCCESS]: set_discount_type1_success,
  [Types.SET_DISCOUNT_AMOUNT1_SUCCESS]: set_discount_amount1_success,
  [Types.SET_DISCOUNT_NOTES1_SUCCESS]: set_discount_notes1_success,
  [Types.SET_DISCOUNT_TYPE2_SUCCESS]: set_discount_type2_success,
  [Types.SET_DISCOUNT_AMOUNT2_SUCCESS]: set_discount_amount2_success,
  [Types.SET_DISCOUNT_NOTES2_SUCCESS]: set_discount_notes2_success,
  [Types.SET_DISCOUNT_TYPE3_SUCCESS]: set_discount_type3_success,
  [Types.SET_DISCOUNT_AMOUNT3_SUCCESS]: set_discount_amount3_success,
  [Types.SET_FUEL_TYPE_SUCCESS]: set_fuel_type_success,
  [Types.SET_FUEL_AMOUNT_SUCCESS]: set_fuel_amount_success,
  [Types.SET_FUEL_KILOMETERS_SUCCESS]: set_fuel_kilometers_success,
  [Types.SET_INSURANCE_TYPE_SUCCESS]: set_insurance_type_success,
  [Types.SET_INSURANCE_AMOUNT_SUCCESS]: set_insurance_amount_success,
  [Types.SET_INSURANCE_VALUATION_SUCCESS]: set_insurance_valuation_success,
  [Types.SET_DISCOUNT_NOTES3_SUCCESS]: set_discount_notes3_success,
  [Types.SET_PACKING_AMOUNT_DATA_SUCCESS]: set_packing_amount_data_success,
  [Types.SET_FERRY_AMOUNT_SUCCESS]: set_ferry_amount_success,
  // [Types.SET_DEPOSIT_SUCCESS]: set_deposit_success,
  [Types.SET_GST_TAX_CHECKED_SUCCESS]: set_gst_tax_checked_success,
  [Types.SET_PST_TAX_CHECKED_SUCCESS]: set_pst_tax_checked_success,
  [Types.SET_OTHER_COST_AMOUNT_DTA_SUCCESS]: set_other_cost_amount_data_success,
  [Types.SET_SURCHARGE_COST_AMOUNT_DATA_SUCCESS]: set_surcharge_cost_amount_data_success,
  [Types.SET_TIP_AMOUNT_DATA_SUCCESS]: set_tip_amount_data_success,
  [Types.SET_SETTLEMENT_AMOUNT_DATA_SUCCESS]: set_settlement_amount_data_success,
  [Types.SET_COMPLETE_STAGE_DATA_SUCCESS]: set_complete_stage_data_success,
  [Types.SET_SEND_INVOICE_STAGE_DATA_SUCCESS]: set_send_invoice_stage_data_success,
  [Types.SET_PAYMENT__TYPE_DATA_SUCCESS]: set_payment_type_data_success,
  [tYPES.SET_PAYMENT_AMOUNT_DATA_SUCCESS]: set_payment_amount_data_success,
  [tYPES.SET_DEPOSIT_AMOUNT_SUCCESS]: set_deposit_amount_success,
  [Types.GET_PAYMENT_STATE_DATA_SUCCESS]: get_payment_state_data_success
});
