import produce from "immer";
import INITIAL_STATE from "../initial_state";

const set_payment_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      payment,
      newBalanceDue,
      receiverSelected,
      paymentTypeSelected
    } = action.data;

    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        balance_due: newBalanceDue
      },
      money: {
        ...draft.data.money,
        payment
      },
      payment: {
        ...draft.data.payment,
        type_payment: paymentTypeSelected,
        receiver: receiverSelected
      }
    };

    draft.updating = false;
  });

const set_packing_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      newPackingCost,
      totalCostWithTaxes,
      newBalanceDue,
      pstTax,
      hstTax
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        packing_supplies: {
          ...draft.data.money.packing_supplies,
          total_packing: newPackingCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_others_cost_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      newOtherCost,
      totalCostWithTaxes,
      newBalanceDue,
      pstTax,
      hstTax
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        other_cost: {
          ...draft.data.money.other_cost,
          other_cost: newOtherCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_surcharge_cost_amount_data_success = (
  state = INITIAL_STATE,
  action
) =>
  produce(state, draft => {
    const {
      newSurchargeCost,
      totalCostWithTaxes,
      newBalanceDue,
      pstTax,
      hstTax
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        surcharge: {
          ...draft.data.money.surcharge,
          surcharge: newSurchargeCost
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_ferry_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      ferryAmount,
      totalCostWithTaxes,
      newBalanceDue,
      pstTax,
      hstTax
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        ferries: {
          ...draft.data.money.ferries,
          amount: ferryAmount,
          ferry_cost: ferryAmount
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_tip_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      newTipAmount,
      totalCostWithTaxes,
      newBalanceDue,
      pstTax,
      hstTax
    } = action.data;
    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        tip: {
          ...draft.data.money.tip,
          tip_cost: newTipAmount,
          amount: newTipAmount
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_settlement_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      settlementAmount,
      totalCostWithTaxes,
      newBalanceDue,
      pstTax,
      hstTax
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        settlement: {
          ...draft.data.money.settlement,
          amount: settlementAmount
        }
      },
      move: {
        ...draft.data.move,
        total_cost: totalCostWithTaxes,
        balance_due: newBalanceDue,
        gst_hst: hstTax,
        pst: pstTax
      }
    };

    draft.updating = false;
  });

const set_deposit_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      depositAmount,
      // newMoveCost,
      // newDiscount1Cost,
      // newDiscount2Cost,
      // newDiscount3Cost,
      // newFuelCost,
      // newInsuranceCost,
      // newStairChargeCost,
      // newTotalCost,
      // hstTax,
      // pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        balance_due: balanceDue
      },
      money: {
        ...draft.data.money,
        desposit: depositAmount
      }
    };
    draft.updating = false;
  });

export {
  set_payment_amount_data_success,
  set_packing_amount_data_success,
  set_others_cost_amount_data_success,
  set_surcharge_cost_amount_data_success,
  set_ferry_amount_success,
  set_tip_amount_data_success,
  set_settlement_amount_data_success,
  set_deposit_amount_success
};
