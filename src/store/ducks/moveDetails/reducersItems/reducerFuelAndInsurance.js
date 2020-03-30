import produce from "immer";
import INITIAL_STATE from "../initial_state";

const set_fuel_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      fuelType,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_type: fuelType,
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

const set_fuel_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      fuelAmount,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          amount: fuelAmount,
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

const set_fuel_kilometers_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      fuelKilometers,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          kilometers: fuelKilometers,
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

const set_insurance_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      insuranceType,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          insurance_type: insuranceType,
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

const set_insurance_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      insuranceAmount,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          amount: insuranceAmount,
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

const set_insurance_valuation_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      insuranceValuation,
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeCost,
      totalCostWithTaxes,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          move_cost: moveCost
        },
        discount: {
          ...draft.data.money.discount,
          discount: discount1Cost,
          discount2: discount2Cost,
          discount3: discount3Cost
        },
        fuel: {
          ...draft.data.money.fuel,
          fuel_cost: fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          valuation: insuranceValuation,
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
  set_fuel_type_success,
  set_fuel_amount_success,
  set_fuel_kilometers_success,
  set_insurance_type_success,
  set_insurance_amount_success,
  set_insurance_valuation_success
};
