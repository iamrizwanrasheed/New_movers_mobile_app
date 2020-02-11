/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  move_details_update_data: ["data"],
  move_details_update_data_failure: ["data"],
  move_details_update_data_error: ["data"],
  //
  move_details_request: ["data"],
  move_details_success: ["data"],
  move_details_error: ["error"],
  move_details_failure: ["reason"],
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

// const move_details_request = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});
const move_details_update_data = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_update_data_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_update_data_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

// const move_details_update_request = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {});

const move_details_update_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_update_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_update_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const move_details_update_charges_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_payment_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_confirm_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_costs_selected_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_cost_hourly_start_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_cost_hourly_stop_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_cost_hourly_break_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_cost_hourly_minimum_total_time_data_success = (
  state = INITIAL_STATE,
  action
) => produce(state, draft => {});

const set_estimation_time_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_cost_hourly_travel_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const update_move_cost_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const update_move_hourly_rate_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_type1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_amount1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_notes1_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_type2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_amount2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_notes2_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_type3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_amount3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_fuel_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_fuel_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_fuel_kilometers_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_insurance_type_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_insurance_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_insurance_valuation_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_discount_notes3_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_packing_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_deposit_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_gst_tax_checked_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_pst_tax_checked_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_other_cost_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_surcharge_cost_amount_data_success = (
  state = INITIAL_STATE,
  action
) => produce(state, draft => {});

const set_tip_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_settlement_amount_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_ferry_amount_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_complete_stage_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const set_send_invoice_stage_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

const get_payment_state_data_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {});

export default createReducer(INITIAL_STATE, {
  //
  [Types.MOVE_DETAILS_UPDATE_DATA]: move_details_update_data,
  [Types.MOVE_DETAILS_UPDATE_DATA_FAILURE]: move_details_update_data_failure,
  [Types.MOVE_DETAILS_UPDATE_DATA_ERROR]: move_details_update_data_error,

  // [Types.MOVE_DETAILS_REQUEST]: move_details_request,
  [Types.MOVE_DETAILS_SUCCESS]: move_details_success,
  [Types.MOVE_DETAILS_ERROR]: move_details_error,
  [Types.MOVE_DETAILS_FAILURE]: move_details_failure,
  // [Types.MOVE_DETAILS_REQUEST]: move_details_update_request,
  [Types.MOVE_DETAILS_SUCCESS]: move_details_update_success,
  [Types.MOVE_DETAILS_ERROR]: move_details_update_error,
  [Types.MOVE_DETAILS_FAILURE]: move_details_update_failure,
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
  [Types.SET_DEPOSIT_SUCCESS]: set_deposit_success,
  [Types.SET_GST_TAX_CHECKED_SUCCESS]: set_gst_tax_checked_success,
  [Types.SET_PST_TAX_CHECKED_SUCCESS]: set_pst_tax_checked_success,
  [Types.SET_OTHER_COST_AMOUNT_DTA_SUCCESS]: set_other_cost_amount_data_success,
  [Types.SET_SURCHARGE_COST_AMOUNT_DATA_SUCCESS]: set_surcharge_cost_amount_data_success,
  [Types.SET_TIP_AMOUNT_DATA_SUCCESS]: set_tip_amount_data_success,
  [Types.SET_SETTLEMENT_AMOUNT_DATA_SUCCESS]: set_settlement_amount_data_success,
  [Types.SET_COMPLETE_STAGE_DATA_SUCCESS]: set_complete_stage_data_success,
  [Types.SET_SEND_INVOICE_STAGE_DATA_SUCCESS]: set_send_invoice_stage_data_success,
  [Types.GET_PAYMENT_STATE_DATA_SUCCESS]: get_payment_state_data_success
});
