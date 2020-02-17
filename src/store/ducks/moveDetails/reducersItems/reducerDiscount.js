import produce from "immer";
import INITIAL_STATE from "../initial_state";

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
