import produce from "immer";
import INITIAL_STATE from "../initial_state";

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

export {
  set_payment_amount_data_success,
  set_packing_amount_data_success,
  set_other_cost_amount_data_success,
  set_surcharge_cost_amount_data_success,
  set_ferry_amount_success,
  set_tip_amount_data_success,
  set_settlement_amount_data_success,
  set_payment_amount_data_success,
  set_deposit_amount_success
};
