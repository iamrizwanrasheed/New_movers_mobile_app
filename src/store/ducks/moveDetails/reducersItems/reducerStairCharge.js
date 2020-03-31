import produce from "immer";
import INITIAL_STATE from "../initial_state";

const set_stair_charge_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeType,
      stairChargeCost,
      totalCost,
      balanceDue,
      hstTax,
      pstTax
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
          insurance_cost: insuranceCost
        },
        stair_charge: {
          ...draft.data.money.stair_charge,
          type_stair: stairChargeType,
          stair_charge_cost: stairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_stair_charge_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeAmount,
      stairChargeCost,
      totalCost,
      balanceDue,
      hstTax,
      pstTax
    } = action.data;

    console.log("amount", stairChargeAmount, stairChargeCost);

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
          insurance_cost: insuranceCost
        },
        stair_charge: {
          ...draft.data.money.stair_charge,
          amount: stairChargeAmount,
          stair_charge_cost: stairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_stair_charge_stairs_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      moveCost,
      discount1Cost,
      discount2Cost,
      discount3Cost,
      fuelCost,
      insuranceCost,
      stairChargeStairs,
      stairChargeCost,
      totalCost,
      balanceDue,
      hstTax,
      pstTax
    } = action.data;
    console.log("stairChargeStairs", stairChargeStairs, stairChargeCost);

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
          insurance_cost: insuranceCost
        },
        stair_charge: {
          ...draft.data.money.stair_charge,
          stairs: stairChargeStairs,
          stair_charge_cost: stairChargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

export {
  set_stair_charge_type_success,
  set_stair_charge_amount_success,
  set_stair_charge_stairs_success
};
