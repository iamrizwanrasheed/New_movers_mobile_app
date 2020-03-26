import produce from "immer";
import INITIAL_STATE from "../initial_state";

const set_discount_type1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      discountType,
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
          discount_type: discountType,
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

const set_discount_amount1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      discountAmount,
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
          amount: discountAmount,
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
    const {
      discountType,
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
          discount_type2: discountType,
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

const set_discount_amount2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      discountAmount,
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
          amount2: discountAmount,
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
    const {
      discountType,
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
          discount_type3: discountType,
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

const set_discount_amount3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      discountAmount,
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
          amount3: discountAmount,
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

export {
  set_discount_type1_success,
  set_discount_amount1_success,
  set_discount_notes1_success,
  set_discount_type2_success,
  set_discount_amount2_success,
  set_discount_notes2_success,
  set_discount_type3_success,
  set_discount_amount3_success,
  set_discount_notes3_success
};
