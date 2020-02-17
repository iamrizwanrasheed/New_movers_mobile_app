import produce from "immer";
import INITIAL_STATE from "../initial_state";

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

export {
  set_fuel_type_success,
  set_fuel_amount_success,
  set_fuel_kilometers_success,
  set_insurance_type_success,
  set_insurance_amount_success,
  set_insurance_valuation_success
};
