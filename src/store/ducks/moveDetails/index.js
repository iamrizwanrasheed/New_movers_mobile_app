/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

import {
  set_discount_type1_success,
  set_discount_amount1_success,
  set_discount_notes1_success,
  set_discount_type2_success,
  set_discount_amount2_success,
  set_discount_notes2_success,
  set_discount_type3_success,
  set_discount_amount3_success,
  set_discount_notes3_success
} from "./reducersItems/reducerDiscount";

import {
  set_cost_hourly_minimum_total_time_data_success,
  set_cost_hourly_start_data_success,
  set_cost_hourly_stop_data_success,
  set_cost_hourly_travel_data_success,
  set_cost_hourly_break_data_success,
  set_move_hourly_rate_success,
  set_estimation_time_data_success
} from "./reducersItems/reducerHourly";

import {
  set_payment_amount_data_success,
  set_packing_amount_data_success,
  set_others_cost_amount_data_success,
  set_surcharge_cost_amount_data_success,
  set_ferry_amount_success,
  set_tip_amount_data_success,
  set_settlement_amount_data_success,
  set_deposit_amount_success
} from "./reducersItems/reducerCostAmount";

import {
  set_fuel_type_success,
  set_fuel_amount_success,
  set_fuel_kilometers_success,
  set_insurance_type_success,
  set_insurance_amount_success,
  set_insurance_valuation_success
} from "./reducersItems/reducerFuelAndInsurance";

import {
  set_stair_charge_type_success,
  set_stair_charge_amount_success,
  set_stair_charge_stairs_success
} from "./reducersItems/reducerStairCharge";

export const { Types, Creators } = createActions({
  //

  // ********************
  move_details_feching_data: ["id"],
  move_details_feching_success: ["data"],
  move_details_feching_error: ["error"],
  move_details_feching_failure: ["reason"],
  //
  move_details_update_data: ["data"],
  move_details_update_error: ["error"],
  move_details_update_failure: ["reason"],
  //
  set_confirm_data_success: ["response"],
  //
  set_cost_hourly_minimum_total_time_data_success: ["data"],
  set_cost_hourly_start_data_success: ["data"],
  set_cost_hourly_stop_data_success: ["data"],
  set_cost_hourly_travel_data_success: ["data"],
  set_cost_hourly_break_data_success: ["data"],
  set_move_hourly_rate_success: ["data"],
  set_estimation_time_data_success: ["data"],
  //
  set_packing_amount_data_success: ["data"],
  set_others_cost_amount_data_success: ["data"],
  set_surcharge_cost_amount_data_success: ["data"],
  set_tip_amount_data_success: ["data"],
  set_settlement_amount_data_success: ["data"],
  set_payment_amount_data_success: ["data"],
  set_ferry_amount_success: ["data"],
  set_deposit_amount_success: ["data"],
  //
  set_discount_type1_success: ["data"],
  set_discount_amount1_success: ["data"],
  set_discount_notes1_success: ["data"],
  set_discount_type2_success: ["data"],
  set_discount_amount2_success: ["data"],
  set_discount_notes2_success: ["data"],
  set_discount_type3_success: ["data"],
  set_discount_amount3_success: ["data"],
  set_discount_notes3_success: ["data"],
  //
  set_fuel_type_success: ["data"],
  set_fuel_amount_success: ["data"],
  set_fuel_kilometers_success: ["data"],
  set_insurance_type_success: ["data"],
  set_insurance_amount_success: ["data"],
  set_insurance_valuation_success: ["data"],
  //
  set_stair_charge_type_success: ["data"],
  set_stair_charge_amount_success: ["data"],
  set_stair_charge_stairs_success: ["data"],
  //
  set_complete_stage_data_success: ["data"],
  set_send_invoice_stage_data_success: ["data"],
  set_gst_tax_checked_success: ["data"],
  set_pst_tax_checked_success: ["data"],
  //
  set_costs_selected_success: ["data"],
  update_charges_success: ["data"],
  move_cost_type_success: ["data"],
  set_payment_type_data_success: [""],
  get_payment_state_data_success: ["data"],

  // calls
  call_set_confirm_data: ["moveRecordId"],
  //
  call_set_cost_hourly_minimum_total_time_data_success: ["data"],
  call_set_cost_hourly_start_data_success: ["data"],
  call_set_cost_hourly_stop_data_success: ["data"],
  call_set_cost_hourly_travel_data_success: ["data"],
  call_set_cost_hourly_break_data_success: ["data"],
  call_set_move_hourly_rate_success: ["data"],
  call_set_estimation_time_data_success: ["data"],
  //
  call_set_packing_amount_data_success: ["data"],
  call_set_others_cost_amount_data_success: ["data"],
  call_set_surcharge_cost_amount_data_success: ["data"],
  call_set_tip_amount_data_success: ["data"],
  call_set_settlement_amount_data_success: ["data"],
  call_set_payment_amount_data_success: ["data"],
  call_set_ferry_amount_success: ["data"],
  call_set_deposit_amount_success: ["data"],
  //
  call_set_discount_type1_success: ["data"],
  call_set_discount_amount1_success: ["data"],
  call_set_discount_notes1_success: ["data"],
  call_set_discount_type2_success: ["data"],
  call_set_discount_amount2_success: ["data"],
  call_set_discount_notes2_success: ["data"],
  call_set_discount_type3_success: ["data"],
  call_set_discount_amount3_success: ["data"],
  call_set_discount_notes3_success: ["data"],
  //
  call_set_fuel_type_success: ["data"],
  call_set_fuel_amount_success: ["data"],
  call_set_fuel_kilometers_success: ["data"],
  call_set_insurance_type_success: ["data"],
  call_set_insurance_amount_success: ["data"],
  call_set_insurance_valuation_success: ["data"],
  //
  call_set_stair_charge_type_success: ["data"],
  call_set_stair_charge_amount_success: ["data"],
  call_set_stair_charge_stairs_success: ["data"],
  //
  call_set_complete_stage_data_success: ["data"],
  call_set_send_invoice_stage_data_success: ["data"],
  call_set_gst_tax_checked_success: ["data"],
  call_set_pst_tax_checked_success: ["data"],
  //
  call_set_costs_selected_success: ["data"],
  call_update_charges_success: ["data"],
  call_move_cost_type_success: ["data"]

  // set_deposit_success: ["data"],
});

const move_details_update_data = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.updating = true;
  });

const move_details_update_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = "Server Error";
    draft.updating = false;
  });

const move_details_update_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = action.error;
    draft.updating = false;
  });

const update_charges_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.updating = false;
  });

// move details

// const move_details_feching_data = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {
//     draft.data = [];
//     draft.isFetching = true;
//   });

const move_details_feching_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.data = action.data;
    draft.isFetching = false;
    draft.error = null;
  });

const move_details_feching_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = action.error;
    draft.isFetching = false;
  });

const move_details_feching_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = "Server Error";
    draft.isFetching = false;
  });
// move details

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

const move_cost_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      costType,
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
      balanceDue,
      timeDiffFormatted
    } = action.data;

    draft.data = {
      ...draft.data,
      money: {
        ...draft.data.money,
        move_cost: {
          ...draft.data.money.move_cost,
          cost_type: costType,
          hours: timeDiffFormatted,
          move_cost: moveCost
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

const set_costs_selected_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      gstHst,
      pst,
      packingSelected,
      packingAmount,
      otherCostSelected,
      otherCostAmount,
      surchargeSelected,
      surchargeAmount,
      tipSelected,
      tipAmount,
      ferriesSelected,
      ferriesAmount,
      settlementSelected,
      settlementAmount,
      fuelSelected,
      fuelKilometers,
      fuelType,
      fuelAmount,
      fuelCost,
      insuranceSelected,
      insuranceType,
      insuranceAmount,
      insuranceValuation,
      insuranceCost,
      discount1Selected,
      discount1Type,
      discount1Amount,
      discount1Cost,
      discount2Selected,
      discount2Type,
      discount2Amount,
      discount2Cost,
      discount3Selected,
      discount3Type,
      discount3Amount,
      discount3Cost,
      totalCost,
      balanceDue,
      stairChargeAmount,
      stairChargeType,
      stairChargeStairs,
      stairChargeSelected,
      stairChargeCost,
      // init 3% discount
      threePCashDiscountSelected,
      totalCostCalculateThreePercent,
      discountTypethreePCashDiscount,
      amountThreePCashDiscount,
      notesthreePCashDiscount,
      // end 3% discount

      // init 5% discount
      fivePSeniorsDiscountSelected,
      totalCostCalculateFiveSeniorsPercent,
      discountTypeFivePSeniorsDiscount,
      amountFivePSeniorsDiscount,
      notesFivePSeniorsDiscount,
      // end 5% discount

      // init 10% discount
      tenPMidMonthDiscountSelected,
      totalCostCalculateTenMidMonthPercent,
      discountTypeTenPMidMonthDiscount,
      amountPMidMonthDiscount,
      notesPMidMonthDiscount
      // end 10% discount
    } = action.data;

    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        packing_selected: packingSelected,
        other_cost_selected: otherCostSelected,
        surchage_selected: surchargeSelected,
        tip_selected: tipSelected,
        fuel_cost_selected: fuelSelected,
        ferries_selected: ferriesSelected,
        settlement_selected: settlementSelected,
        insurance_selected: insuranceSelected,
        stair_charge_selected: stairChargeSelected,
        discount_selected: discount1Selected,
        discount2_selected: discount2Selected,
        discount3_selected: discount3Selected,
        three_p_cash_discount_selected: threePCashDiscountSelected,
        five_p_seniors_discount_selected: fivePSeniorsDiscountSelected,
        ten_p_mid_month_discount_selected: tenPMidMonthDiscountSelected,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: gstHst,
        pst
      },
      money: {
        ...draft.data.money,
        packing_supplies: {
          ...draft.data.money.packing_supplies,
          total_packing: packingAmount
        },
        other_cost: {
          ...draft.data.money.other_cost,
          other_cost: otherCostAmount
        },
        surcharge: {
          ...draft.data.money.surcharge,
          surcharge: surchargeAmount
        },
        tip: {
          ...draft.data.money.tip,
          amount: tipAmount,
          tip_cost: tipAmount
        },
        ferries: {
          ...draft.data.money.ferries,
          amount: ferriesAmount,
          ferry_cost: ferriesAmount
        },
        settlement: {
          ...draft.data.money.settlement,
          amount: settlementAmount
        },
        fuel: {
          ...draft.data.money.fuel,
          amount: fuelAmount,
          kilometers: fuelKilometers,
          fuel_type: fuelType,
          fuel_cost: fuelCost
        },
        insurance: {
          ...draft.data.money.insurance,
          amount: insuranceAmount,
          insurance_type: insuranceType,
          valuation: insuranceValuation,
          insurance_cost: insuranceCost
        },
        stair_charge: {
          ...state.data.money.stair_charge,
          amount: stairChargeAmount,
          type: stairChargeType,
          stairs: stairChargeStairs,
          stair_charge_cost: stairChargeCost
        },
        discount: {
          ...draft.data.money.discount,
          discount_type: discount1Type,
          amount: discount1Amount,
          discount: discount1Cost,
          discount_type2: discount2Type,
          amount2: discount2Amount,
          discount2: discount2Cost,
          discount_type3: discount3Type,
          amount3: discount3Amount,
          discount3: discount3Cost,
          // init 3% discount
          discountthree_p_cash_discount: totalCostCalculateThreePercent,
          discount_typethree_p_cash_discount: discountTypethreePCashDiscount,
          amountthree_p_cash_discount: amountThreePCashDiscount,
          notesthree_p_cash_discount: notesthreePCashDiscount,
          // end 3% discount

          // init 5% discount

          discountfive_p_seniors_discount: totalCostCalculateFiveSeniorsPercent,
          discount_typefive_p_seniors_discount: discountTypeFivePSeniorsDiscount,
          amountfive_p_seniors_discount: amountFivePSeniorsDiscount,
          notesfive_p_seniors_discount: notesFivePSeniorsDiscount,
          // end 5% discount

          // init 10% discount
          discountten_p_mid_month_discount: totalCostCalculateTenMidMonthPercent,
          discount_typeten_p_mid_month_discount: discountTypeTenPMidMonthDiscount,
          amountten_p_mid_month_discount: amountPMidMonthDiscount,
          notesten_p_mid_month_discount: notesPMidMonthDiscount
          // end 10% discount
        }
      }
    };
    draft.updating = false;
  });

const set_payment_type_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.updating = false;
  });

const set_gst_tax_checked_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      gstTaxChecked,
      totalCost,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;
    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax,
        gst_hst_checked: gstTaxChecked
      }
    };

    draft.updating = false;
  });

const set_pst_tax_checked_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    const {
      pstTaxChecked,
      totalCost,
      hstTax,
      pstTax,
      balanceDue
    } = action.data;

    draft.data = {
      ...draft.data,
      move: {
        ...draft.data.move,
        total_cost: totalCost,
        balance_due: balanceDue,
        gst_hst: hstTax,
        pst: pstTax,
        pst_checked: pstTaxChecked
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
  // move_details_feching_data
  // [Types.MOVE_DETAILS_FECHING_DATA]: move_details_feching_data,
  [Types.MOVE_DETAILS_FECHING_SUCCESS]: move_details_feching_success,
  [Types.MOVE_DETAILS_FECHING_ERROR]: move_details_feching_error,
  [Types.MOVE_DETAILS_FECHING_FAILURE]: move_details_feching_failure,
  //
  [Types.MOVE_DETAILS_UPDATE_DATA]: move_details_update_data,
  [Types.MOVE_DETAILS_UPDATE_FAILURE]: move_details_update_failure,
  [Types.MOVE_DETAILS_UPDATE_ERROR]: move_details_update_error,
  [Types.SET_CONFIRM_DATA_SUCCESS]: set_confirm_data_success,
  //
  [Types.SET_COST_HOURLY_START_DATA_SUCCESS]: set_cost_hourly_start_data_success,
  [Types.SET_COST_HOURLY_STOP_DATA_SUCCESS]: set_cost_hourly_stop_data_success,
  [Types.SET_COST_HOURLY_BREAK_DATA_SUCCESS]: set_cost_hourly_break_data_success,
  [Types.SET_COST_HOURLY_TRAVEL_DATA_SUCCESS]: set_cost_hourly_travel_data_success,
  [Types.SET_COST_HOURLY_MINIMUM_TOTAL_TIME_DATA_SUCCESS]: set_cost_hourly_minimum_total_time_data_success,
  [Types.SET_MOVE_HOURLY_RATE_SUCCESS]: set_move_hourly_rate_success,
  [Types.SET_ESTIMATION_TIME_DATA_SUCCESS]: set_estimation_time_data_success,
  //
  [Types.SET_PACKING_AMOUNT_DATA_SUCCESS]: set_packing_amount_data_success,
  [Types.SET_OTHERS_COST_AMOUNT_DATA_SUCCESS]: set_others_cost_amount_data_success,
  [Types.SET_SURCHARGE_COST_AMOUNT_DATA_SUCCESS]: set_surcharge_cost_amount_data_success,
  [Types.SET_TIP_AMOUNT_DATA_SUCCESS]: set_tip_amount_data_success,
  [Types.SET_SETTLEMENT_AMOUNT_DATA_SUCCESS]: set_settlement_amount_data_success,
  [Types.SET_PAYMENT_AMOUNT_DATA_SUCCESS]: set_payment_amount_data_success,
  [Types.SET_DEPOSIT_AMOUNT_SUCCESS]: set_deposit_amount_success,
  [Types.SET_FERRY_AMOUNT_SUCCESS]: set_ferry_amount_success,
  //
  [Types.SET_DISCOUNT_TYPE1_SUCCESS]: set_discount_type1_success,
  [Types.SET_DISCOUNT_AMOUNT1_SUCCESS]: set_discount_amount1_success,
  [Types.SET_DISCOUNT_NOTES1_SUCCESS]: set_discount_notes1_success,
  [Types.SET_DISCOUNT_TYPE2_SUCCESS]: set_discount_type2_success,
  [Types.SET_DISCOUNT_AMOUNT2_SUCCESS]: set_discount_amount2_success,
  [Types.SET_DISCOUNT_NOTES2_SUCCESS]: set_discount_notes2_success,
  [Types.SET_DISCOUNT_TYPE3_SUCCESS]: set_discount_type3_success,
  [Types.SET_DISCOUNT_AMOUNT3_SUCCESS]: set_discount_amount3_success,
  [Types.SET_DISCOUNT_NOTES3_SUCCESS]: set_discount_notes3_success,
  //
  [Types.SET_FUEL_TYPE_SUCCESS]: set_fuel_type_success,
  [Types.SET_FUEL_AMOUNT_SUCCESS]: set_fuel_amount_success,
  [Types.SET_FUEL_KILOMETERS_SUCCESS]: set_fuel_kilometers_success,
  [Types.SET_INSURANCE_TYPE_SUCCESS]: set_insurance_type_success,
  [Types.SET_INSURANCE_AMOUNT_SUCCESS]: set_insurance_amount_success,
  [Types.SET_INSURANCE_VALUATION_SUCCESS]: set_insurance_valuation_success,
  //
  [Types.SET_STAIR_CHARGE_TYPE_SUCCESS]: set_stair_charge_type_success,
  [Types.SET_STAIR_CHARGE_AMOUNT_SUCCESS]: set_stair_charge_amount_success,
  [Types.SET_STAIR_CHARGE_STAIRS_SUCCESS]: set_stair_charge_stairs_success,
  //
  [Types.SET_COMPLETE_STAGE_DATA_SUCCESS]: set_complete_stage_data_success,
  [Types.SET_SEND_INVOICE_STAGE_DATA_SUCCESS]: set_send_invoice_stage_data_success,
  [Types.SET_GST_TAX_CHECKED_SUCCESS]: set_gst_tax_checked_success,
  [Types.SET_PST_TAX_CHECKED_SUCCESS]: set_pst_tax_checked_success,
  //
  [Types.SET_COSTS_SELECTED_SUCCESS]: set_costs_selected_success,
  [Types.UPDATE_CHARGES_SUCCESS]: update_charges_success,
  [Types.MOVE_COST_TYPE_SUCCESS]: move_cost_type_success,
  [Types.SET_PAYMENT_TYPE_DATA_SUCCESS]: set_payment_type_data_success,
  [Types.GET_PAYMENT_STATE_DATA_SUCCESS]: get_payment_state_data_success
});
