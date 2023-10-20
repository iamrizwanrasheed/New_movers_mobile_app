/* eslint-disable no-unused-vars */
// import { AsyncStorage } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  UPDATING_DATA,
  UPDATE_CHARGE_SUCCESS,
  SET_MOVE_COST_TYPE_SUCCESS,
  SET_MOVE_HOURLY_RATE_SUCCESS,
  SET_MOVE_CARGO_WEIGHT_RATE_SUCCESS,
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_MINIMUM_TIME_DATA_SUCCESS,
  SET_ESTIMATED_WORK_TIME_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COST_HOURLY_TRAVEL_DATA_SUCCESS,
  SET_COMPLETE_STAGE_DATA_SUCCESS,
  SET_SEND_INVOICE_DATA_SUCCESS,
  GET_PAYMENT_STATE_DATA_SUCCESS,
  SET_PACKING_AMOUNT_DATA_SUCCESS,
  SET_OTHER_COST_AMOUNT_DATA_SUCCESS,
  SET_SURCHARGE_AMOUNT_DATA_SUCCESS,
  SET_PIANO_SURCHARGE_DATA_SUCCESS,
  SET_TIP_AMOUNT_DATA_SUCCESS,
  SET_SETTLEMENT_AMOUNT_DATA_SUCCESS,
  SET_COSTS_SELECTED_SUCCESS,
  SET_PAYMENT_TYPE_DATA_SUCCESS,
  SET_PAYMENT_AMOUNT_DATA_SUCCESS,
  UPDATING_DATA_ERROR,
  UPDATING_DATA_FAILURE,
  SET_DISCOUNT_TYPE1_SUCCESS,
  SET_DISCOUNT_AMOUNT1_SUCCESS,
  SET_DISCOUNT_NOTES1_SUCCESS,
  SET_DISCOUNT_TYPE2_SUCCESS,
  SET_DISCOUNT_AMOUNT2_SUCCESS,
  SET_DISCOUNT_NOTES2_SUCCESS,
  SET_DISCOUNT_TYPE3_SUCCESS,
  SET_DISCOUNT_AMOUNT3_SUCCESS,
  SET_DISCOUNT_NOTES3_SUCCESS,
  SET_FUEL_TYPE_SUCCESS,
  SET_FUEL_AMOUNT_SUCCESS,
  SET_FUEL_KILOMETERS_SUCCESS,
  SET_INSURANCE_TYPE_SUCCESS,
  SET_INSURANCE_AMOUNT_SUCCESS,
  SET_INSURANCE_VALUATION_SUCCESS,
  SET_FERRY_AMOUNT_SUCCESS,
  SET_DEPOSIT_AMOUNT_SUCCESS,
  SET_GST_TAX_CHECKED_SUCCESS,
  SET_PST_TAX_CHECKED_SUCCESS,
  SET_STAIR_CHARGE_AMOUNT_SUCCESS,
  SET_STAIR_CHARGE_TYPE_SUCCESS,
  SET_STAIR_CHARGE_STAIRS_SUCCESS,
  CONFIRM
} from "../../constants/ActionType";
import {
  movedetails,
  setConfirmAPI,
  setCompleteStageAPI,
  setSendInvoiceStageAPI,
  updateMoveDetails,
  confirm
} from "../../api";

export const changeUnconfirm = item => ({
  type: CONFIRM,
  item
});

export const getData = item => ({
  type: FETCHING_DATA,
  item
});

export const getDataSuccess = (item, data = null) => ({
  type: FETCHING_DATA_SUCCESS,
  item,
  data
});

export const getDataError = (item, error) => ({
  type: FETCHING_DATA_ERROR,
  item,
  error
});

export const getDataFailure = item => ({
  type: FETCHING_DATA_FAILURE,
  item
});

export const updateData = item => ({
  type: UPDATING_DATA,
  item
});

export const updateDataFailure = item => ({
  type: UPDATING_DATA_FAILURE,
  item
});

export const updateDataError = (item, error) => ({
  type: UPDATING_DATA_ERROR,
  item,
  error
});

export const updateChargesSuccess = item => ({
  type: UPDATE_CHARGE_SUCCESS,
  item
});

export const setPaymentTypeDataSuccess = item => ({
  type: SET_PAYMENT_TYPE_DATA_SUCCESS,
  item
});

export const setPaymentAmountDataSuccess = (
  item,
  newPayment,
  newBalanceDue,
  receiverSelected,
  paymentTypeSelected
) => ({
  type: SET_PAYMENT_AMOUNT_DATA_SUCCESS,
  item,
  newPayment,
  newBalanceDue,
  receiverSelected,
  paymentTypeSelected
});

export const setConfirmDataSuccess = item => ({
  type: SET_CONFIRM_DATA_SUCCESS,
  item
});

export const setCostsSelectedSuccess = (
  item,
  gstHst,
  pst,
  packingSelected,
  packingAmount,
  otherCostSelected,
  otherCostAmount,
  surchargeSelected,
  surchargeAmount,
  pianoSurchargeSelected,
  pianoSurchargeAmount,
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
  newTotalCost,
  newBalanceDue,
  stairChargeAmount,
  stairChargeType,
  stairChargeStairs,
  stairChargeSelected,
  stairChargeCost,
  // init 3% discount
  threePCashDiscountSelected,
  newTotalCostCalculateThreePercent,
  discountTypethreePCashDiscount,
  amountThreePCashDiscount,
  notesthreePCashDiscount,
  // end 3% discount

  // init 5% discount
  fivePSeniorsDiscountSelected,
  newTotalCostCalculateFiveSeniorsPercent,
  discountTypeFivePSeniorsDiscount,
  amountFivePSeniorsDiscount,
  notesFivePSeniorsDiscount,
  // end 5% discount

  // init 10% discount
  tenPMidMonthDiscountSelected,
  newTotalCostCalculateTenMidMonthPercent,
  discountTypeTenPMidMonthDiscount,
  amountPMidMonthDiscount,
  notesPMidMonthDiscount
  // end 10% discount
) => ({
  type: SET_COSTS_SELECTED_SUCCESS,
  item,
  gstHst,
  pst,
  packingSelected,
  packingAmount,
  otherCostSelected,
  otherCostAmount,
  surchargeSelected,
  surchargeAmount,
  pianoSurchargeSelected,
  pianoSurchargeAmount,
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
  newTotalCost,
  newBalanceDue,
  stairChargeAmount,
  stairChargeType,
  stairChargeStairs,
  stairChargeSelected,
  stairChargeCost,
  // init 3% discount
  threePCashDiscountSelected,
  newTotalCostCalculateThreePercent,
  discountTypethreePCashDiscount,
  amountThreePCashDiscount,
  notesthreePCashDiscount,
  // end 3% discount

  // init 5% discount
  fivePSeniorsDiscountSelected,
  newTotalCostCalculateFiveSeniorsPercent,
  discountTypeFivePSeniorsDiscount,
  amountFivePSeniorsDiscount,
  notesFivePSeniorsDiscount,
  // end 5% discount

  // init 10% discount
  tenPMidMonthDiscountSelected,
  newTotalCostCalculateTenMidMonthPercent,
  discountTypeTenPMidMonthDiscount,
  amountPMidMonthDiscount,
  notesPMidMonthDiscount
  // end 10% discount
});

export const setCostHourlyStartDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeStart,
  response,
  subStage,
  hstTax,
  // pstTax,
  hours
) => ({
  type: SET_COST_HOURLY_START_DATA_SUCCESS,
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeStart,
  subStage,
  hstTax,
  // pstTax,
  hours,
  response
});

export const setCostHourlyStopDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeStop,
  response,
  subStage,
  hstTax,
  // pstTax,
  hours
) => ({
  type: SET_COST_HOURLY_STOP_DATA_SUCCESS,
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeStop,
  subStage,
  response,
  hstTax,
  // pstTax,
  hours
});

export const setCostHourlyBreakDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeBreak,
  response,
  hstTax,
  // pstTax,
  hours
) => ({
  type: SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeBreak,
  response,
  hstTax,
  // pstTax,
  hours
});

export const setCostHourlyMinimumTotalTimeDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  minimumTotalTime,
  response,
  hstTax,
  // pstTax,
  hours
) => ({
  type: SET_COST_HOURLY_MINIMUM_TIME_DATA_SUCCESS,
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  minimumTotalTime,
  response,
  hstTax,
  // pstTax,
  hours
});

export const setEstimationTimeDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  estimatedWorkTime,
  response,
  hstTax,
  // pstTax,
  hours
) => ({
  type: SET_ESTIMATED_WORK_TIME_DATA_SUCCESS,
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  estimatedWorkTime,
  response,
  hstTax,
  // pstTax,
  hours
});

export const setCostHourlyTravelDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeTravel,
  response,
  hstTax,
  // pstTax,
  hours
) => ({
  type: SET_COST_HOURLY_TRAVEL_DATA_SUCCESS,
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  newBalanceDue,
  timeTravel,
  response,
  hstTax,
  // pstTax,
  hours
});

export const updateMoveCostTypeSuccess = (
  item,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
) => ({
  type: SET_MOVE_COST_TYPE_SUCCESS,
  item,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
});

export const updateMoveHourlyRateSuccess = (
  item,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
) => ({
  type: SET_MOVE_HOURLY_RATE_SUCCESS,
  item,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
});

export const updateMoveCargoWeightSuccess = (
  item,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
) => ({
  type: SET_MOVE_CARGO_WEIGHT_RATE_SUCCESS,
  item,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
});

export const setDiscountType1Success = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_DISCOUNT_TYPE1_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setDiscountAmount1Success = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_DISCOUNT_AMOUNT1_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setDiscountNotes1Success = (item, discountNote) => ({
  type: SET_DISCOUNT_NOTES1_SUCCESS,
  item,
  discountNote
});

export const setDiscountType2Success = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_DISCOUNT_TYPE2_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setDiscountAmount2Success = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_DISCOUNT_AMOUNT2_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setDiscountNotes2Success = (item, discountNote) => ({
  type: SET_DISCOUNT_NOTES2_SUCCESS,
  item,
  discountNote
});

export const setDiscountType3Success = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_DISCOUNT_TYPE3_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setDiscountAmount3Success = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_DISCOUNT_AMOUNT3_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setFuelTypeSuccess = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_FUEL_TYPE_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setFuelAmountSuccess = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_FUEL_AMOUNT_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setFuelKilometersSuccess = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_FUEL_KILOMETERS_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setInsuranceTypeSuccess = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_INSURANCE_TYPE_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setInsuranceAmountSuccess = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_INSURANCE_AMOUNT_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setInsuranceValuationSuccess = (
  item,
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
  // pstTax,
  balanceDue
) => ({
  type: SET_INSURANCE_VALUATION_SUCCESS,
  item,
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
  // pstTax,
  balanceDue
});

export const setDiscountNotes3Success = (item, discountNote) => ({
  type: SET_DISCOUNT_NOTES3_SUCCESS,
  item,
  discountNote
});

export const setPackingAmountDataSuccess = (
  item,
  newPackingCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => ({
  type: SET_PACKING_AMOUNT_DATA_SUCCESS,
  item,
  newPackingCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
});

export const setDepositSuccess = (
  item,
  depositAmount,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
) => ({
  type: SET_DEPOSIT_AMOUNT_SUCCESS,
  item,
  depositAmount,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
});

export const setGstTaxCheckedSuccess = (
  item,
  gstTaxChecked,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
) => ({
  type: SET_GST_TAX_CHECKED_SUCCESS,
  item,
  gstTaxChecked,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
});

export const setPstTaxCheckedSuccess = (
  item,
  // pstTaxChecked,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
) => ({
  type: SET_PST_TAX_CHECKED_SUCCESS,
  item,
  // pstTaxChecked,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
});

export const setOtherCostAmountDataSuccess = (
  item,
  newOtherCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => ({
  type: SET_OTHER_COST_AMOUNT_DATA_SUCCESS,
  item,
  newOtherCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
});

export const setSurchargeCostAmountDataSuccess = (
  item,
  newSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => ({
  type: SET_SURCHARGE_AMOUNT_DATA_SUCCESS,
  item,
  newSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
});

export const setPianoSurchargeDataSuccess = (
  item,
  newPianoSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  hstTax
) => ({
  type: SET_PIANO_SURCHARGE_DATA_SUCCESS,
  item,
  newPianoSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  hstTax
});

export const setTipAmountDataSuccess = (
  item,
  tipAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => ({
  type: SET_TIP_AMOUNT_DATA_SUCCESS,
  item,
  tipAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
});

export const setSettlementAmountDataSuccess = (
  item,
  settlementAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => ({
  type: SET_SETTLEMENT_AMOUNT_DATA_SUCCESS,
  item,
  settlementAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
});

export const setFerryAmountSuccess = (
  item,
  ferryAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => ({
  type: SET_FERRY_AMOUNT_SUCCESS,
  item,
  ferryAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
});

export const setCompleteStageDataSuccess = (item, response) => ({
  type: SET_COMPLETE_STAGE_DATA_SUCCESS,
  item,
  response
});

export const setSendInvoiceStageDataSuccess = (item, response) => ({
  type: SET_SEND_INVOICE_DATA_SUCCESS,
  item,
  response
});

export const getPaymentStateDataSuccess = (item, data = null) => ({
  type: GET_PAYMENT_STATE_DATA_SUCCESS,
  item,
  data
});

export const setConfirmAction = moveRecordId => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    await setConfirmAPI(token, company, moveRecordId);

    // if (response.status === "ok") {
    dispatch(setConfirmDataSuccess("MOVEDETAIL"));
    // } else {
    //   dispatch(getDataError("MOVEDETAIL", response.error));
    // }
  } catch (err) {
    // dispatch(getDataFailure("MOVEDETAIL"));
  }
};

/* see whats */
export const updateCostsSelected = (
  moveId,
  fieldsToUpdate,
  gstHst,
  // pst,
  packingSelected,
  packingAmount,
  otherCostSelected,
  otherCostAmount,
  surchargeSelected,
  surchargeAmount,
  pianoSurchargeSelected,
  pianoSurchargeAmount,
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
  newTotalCost,
  newBalanceDue,
  stairChargeAmount,
  stairChargeType,
  stairChargeStairs,
  stairChargeSelected,
  stairChargeCost,
  // init 3% discount
  threePCashDiscountSelected,
  newTotalCostCalculateThreePercent,
  discountTypethreePCashDiscount,
  amountThreePCashDiscount,
  notesthreePCashDiscount,
  // end 3% discount

  // init 5% discount
  fivePSeniorsDiscountSelected,
  newTotalCostCalculateFiveSeniorsPercent,
  discountTypeFivePSeniorsDiscount,
  amountFivePSeniorsDiscount,
  notesFivePSeniorsDiscount,
  // end 5% discount

  // init 10% discount
  tenPMidMonthDiscountSelected,
  newTotalCostCalculateTenMidMonthPercent,
  discountTypeTenPMidMonthDiscount,
  amountPMidMonthDiscount,
  notesPMidMonthDiscount
  // end 10% discount
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setCostsSelectedSuccess(
          "MOVEDETAIL",
          gstHst,
          pst,
          packingSelected,
          packingAmount,
          otherCostSelected,
          otherCostAmount,
          surchargeSelected,
          surchargeAmount,
          pianoSurchargeSelected,
          pianoSurchargeAmount,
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
          newTotalCost,
          newBalanceDue,
          stairChargeAmount,
          stairChargeType,
          stairChargeStairs,
          stairChargeSelected,
          stairChargeCost,
          // init 3% discount
          threePCashDiscountSelected,
          newTotalCostCalculateThreePercent,
          discountTypethreePCashDiscount,
          amountThreePCashDiscount,
          notesthreePCashDiscount,
          // end 3% discount

          // init 5% discount
          fivePSeniorsDiscountSelected,
          newTotalCostCalculateFiveSeniorsPercent,
          discountTypeFivePSeniorsDiscount,
          amountFivePSeniorsDiscount,
          notesFivePSeniorsDiscount,
          // end 5% discount

          // init 10% discount
          tenPMidMonthDiscountSelected,
          newTotalCostCalculateTenMidMonthPercent,
          discountTypeTenPMidMonthDiscount,
          amountPMidMonthDiscount,
          notesPMidMonthDiscount
          // end 10% discount
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount1Type = (
  moveId,
  fieldsToUpdate,
  discountType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setDiscountType1Success(
          "MOVEDETAIL",
          discountType,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount1Amount = (
  moveId,
  fieldsToUpdate,
  discountAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setDiscountAmount1Success(
          "MOVEDETAIL",
          discountAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount1Notes = (
  moveId,
  fieldsToUpdate,
  discountNote
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(setDiscountNotes1Success("MOVEDETAIL", discountNote));
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount2Type = (
  moveId,
  fieldsToUpdate,
  discountType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setDiscountType2Success(
          "MOVEDETAIL",
          discountType,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount2Amount = (
  moveId,
  fieldsToUpdate,
  discountAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setDiscountAmount2Success(
          "MOVEDETAIL",
          discountAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount2Notes = (
  moveId,
  fieldsToUpdate,
  discountNote
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(setDiscountNotes2Success("MOVEDETAIL", discountNote));
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount3Type = (
  moveId,
  fieldsToUpdate,
  discountType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setDiscountType3Success(
          "MOVEDETAIL",
          discountType,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount3Amount = (
  moveId,
  fieldsToUpdate,
  discountAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setDiscountAmount3Success(
          "MOVEDETAIL",
          discountAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDiscount3Notes = (
  moveId,
  fieldsToUpdate,
  discountNote
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(setDiscountNotes3Success("MOVEDETAIL", discountNote));
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateFuelType = (
  moveId,
  fieldsToUpdate,
  fuelType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setFuelTypeSuccess(
          "MOVEDETAIL",
          fuelType,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateFuelAmount = (
  moveId,
  fieldsToUpdate,
  fuelAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setFuelAmountSuccess(
          "MOVEDETAIL",
          fuelAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateFuelKilometers = (
  moveId,
  fieldsToUpdate,
  fuelKilometers,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setFuelKilometersSuccess(
          "MOVEDETAIL",
          fuelKilometers,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateInsuranceType = (
  moveId,
  fieldsToUpdate,
  insuranceType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setInsuranceTypeSuccess(
          "MOVEDETAIL",
          insuranceType,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateInsuranceAmount = (
  moveId,
  fieldsToUpdate,
  insuranceAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setInsuranceAmountSuccess(
          "MOVEDETAIL",
          insuranceAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateInsuranceValuation = (
  moveId,
  fieldsToUpdate,
  insuranceValuation,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setInsuranceValuationSuccess(
          "MOVEDETAIL",
          insuranceValuation,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateMoveCostType = (
  moveId,
  fieldsToUpdate,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeBreak,
  timeDiffFormatted
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        updateMoveCostTypeSuccess(
          "MOVEDETAIL",
          value,
          moveCost,
          discount1Cost,
          discount2Cost,
          discount3Cost,
          fuelCost,
          insuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          hstTax,
          // pstTax,
          balanceDue,
          timeDiffFormatted
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateMoveCargoWeight = (
  moveId,
  fieldsToUpdate,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeBreak,
  timeDiffFormatted
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        updateMoveCargoWeightSuccess(
          "MOVEDETAIL",
          value,
          moveCost,
          discount1Cost,
          discount2Cost,
          discount3Cost,
          fuelCost,
          insuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          hstTax,
          // pstTax,
          balanceDue,
          timeDiffFormatted
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateMoveHourlyRate = (
  moveId,
  fieldsToUpdate,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeDiffFormatted
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        updateMoveHourlyRateSuccess(
          "MOVEDETAIL",
          value,
          moveCost,
          discount1Cost,
          discount2Cost,
          discount3Cost,
          fuelCost,
          insuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          hstTax,
          // pstTax,
          balanceDue,
          timeDiffFormatted
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateDeposit = (
  moveId,
  fieldsToUpdate,
  depositAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setDepositSuccess(
          "MOVEDETAIL",
          depositAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateGstTaxChecked = (
  moveId,
  fieldsToUpdate,
  gstTaxChecked,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setGstTaxCheckedSuccess(
          "MOVEDETAIL",
          gstTaxChecked,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updatePstTaxChecked = (
  moveId,
  fieldsToUpdate,
  pstTaxChecked,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setPstTaxCheckedSuccess(
          "MOVEDETAIL",
          pstTaxChecked,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateCharges = (moveId, fieldsToUpdate) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(updateChargesSuccess("MOVEDETAIL"));
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updatePackingAmount = (
  moveId,
  fieldsToUpdate,
  newPackingCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setPackingAmountDataSuccess(
          "MOVEDETAIL",
          newPackingCost,
          totalCostWithTaxes,
          newBalanceDue,
          // pstTax,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateOtherCostAmount = (
  moveId,
  fieldsToUpdate,
  newOtherCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setOtherCostAmountDataSuccess(
          "MOVEDETAIL",
          newOtherCost,
          totalCostWithTaxes,
          newBalanceDue,
          // pstTax,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateSurchargeCostAmount = (
  moveId,
  fieldsToUpdate,
  newSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setSurchargeCostAmountDataSuccess(
          "MOVEDETAIL",
          newSurchargeCost,
          totalCostWithTaxes,
          newBalanceDue,
          // pstTax,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updatePianoSurchargeCostAmount = (
  moveId,
  fieldsToUpdate,
  newPianoSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  hstTax
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setPianoSurchargeDataSuccess(
          "MOVEDETAIL",
          newPianoSurchargeCost,
          totalCostWithTaxes,
          newBalanceDue,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateTipCostAmount = (
  moveId,
  fieldsToUpdate,
  newTipAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setTipAmountDataSuccess(
          "MOVEDETAIL",
          newTipAmount,
          totalCostWithTaxes,
          newBalanceDue,
          // pstTax,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateSettlementCostAmount = (
  moveId,
  settlementId,
  fieldsToUpdate,
  settlementAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax,
  sendConfirm
) => async dispatch => {
  const params = [];
  params.push(`send_settlement_mail=${sendConfirm}`);
  params.push(`move_record_settlement_id=${settlementId}`);
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      params
    );

    if (response.status === "ok") {
      dispatch(
        setSettlementAmountDataSuccess(
          "MOVEDETAIL",
          settlementAmount,
          totalCostWithTaxes,
          newBalanceDue,
          // pstTax,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateFerryCostAmount = (
  moveId,
  fieldsToUpdate,
  ferryAmount,
  totalCostWithTaxes,
  newBalanceDue,
  // pstTax,
  hstTax
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setFerryAmountSuccess(
          "MOVEDETAIL",
          ferryAmount,
          totalCostWithTaxes,
          newBalanceDue,
          // pstTax,
          hstTax
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updatePaymentAmount = (
  moveId,
  moveCostId,
  payment,
  newBalanceDue,
  receiverSelected,
  paymentTypeSelected
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const fieldsToUpdate = [
    {
      fieldId: "move_record[payment]",
      value: payment
    },
    {
      fieldId: "move_record[balance_due]",
      value: newBalanceDue
    },
    {
      fieldId: `payment[${moveCostId}][receiver]`,
      value: receiverSelected
    },
    {
      fieldId: `payment[${moveCostId}][type_payment]`,
      value: paymentTypeSelected
    }
  ];

  updateMoveDetails(token, company, moveId, fieldsToUpdate, [])
    .then(response => {
      if (response.status === "ok") {
        dispatch(
          setPaymentAmountDataSuccess(
            "MOVEDETAIL",
            payment,
            newBalanceDue,
            receiverSelected,
            paymentTypeSelected
          )
        );
      } else {
        dispatch(updateDataError("MOVEDETAIL", response.error));
      }
    })
    .catch(err => {
      dispatch(updateDataFailure("MOVEDETAIL"));
    });
};

export const setCostHourlyStartAction = (
  data,
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue,
  timeStart,
  subStage,
  timeDiff,
  moveDiscountId
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  const {discount, fuel, insurance} = data?.money;
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][start]`,
        value: timeStart
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${discount?.id}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${fuel?.id}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${insurance?.id}][insurance_cost]`,
        value: newInsuranceCost
      },
      {
        fieldId: `discount[${discount?.id}][discountthree_p_cash_discount]`,
        value: newTotalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${discount?.id}][discountfive_p_seniors_discount]`,
        value: newTotalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${discount?.id}][discountten_p_mid_month_discount]`,
        value: newTotalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `move_record[balance_due]`,
        value: newBalanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: newTotalCost
      },
      {
        fieldId: `move_record[gst_hst]`,
        value: hstTax
      },
      // {
      //   fieldId: `move_record[pst]`,
      //   value: pstTax
      // },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setCostHourlyStartDataSuccess(
          "MOVEDETAIL",
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          newTotalCost,
          newBalanceDue,
          timeStart,
          response.data,
          subStage,
          hstTax,
          // pstTax,
          timeDiff
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const setCostHourlyStopAction = (
  data,
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeStop,
  timeDiff,
  moveDiscountId
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  const {discount, fuel, insurance} = data?.money;
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][stop]`,
        value: timeStop
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${discount?.id}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${fuel?.id}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${insurance?.id}][insurance_cost]`,
        value: newInsuranceCost
      },
      {
        fieldId: `discount[${discount?.id}][discountthree_p_cash_discount]`,
        value: newTotalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${discount?.id}][discountfive_p_seniors_discount]`,
        value: newTotalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${discount?.id}][discountten_p_mid_month_discount]`,
        value: newTotalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCostWithTaxes
      },
      {
        fieldId: `move_record[gst_hst]`,
        value: hstTax
      },
      // {
      //   fieldId: `move_record[pst]`,
      //   value: pstTax
      // },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setCostHourlyStopDataSuccess(
          "MOVEDETAIL",
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          balanceDue,
          timeStop,
          response.data,
          "Stop", // Keep substage on stop
          hstTax,
          // pstTax,
          timeDiff
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const setCostHourlyBreakAction = (
  data,
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeBreak,
  timeDiff
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][breaks]`,
        value: timeBreak
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${data?.money?.discount.id}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${data?.money?.discount.id}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${data?.money?.discount.id}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${data?.money?.fuel?.id}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${data?.money?.insurance?.id}][insurance_cost]`,
        value: newInsuranceCost
      },
      {
        fieldId: `discount[${data?.money?.discount.id}][discountthree_p_cash_discount]`,
        value: newTotalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${data?.money?.discount.id}][discountfive_p_seniors_discount]`,
        value: newTotalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${data?.money?.discount.id}][discountten_p_mid_month_discount]`,
        value: newTotalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCostWithTaxes
      },
      {
        fieldId: `move_record[gst_hst]`,
        value: hstTax
      },
      // {
      //   fieldId: `move_record[pst]`,
      //   value: pstTax
      // },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];
    
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setCostHourlyBreakDataSuccess(
          "MOVEDETAIL",
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          balanceDue,
          timeBreak,
          response.data,
          hstTax,
          // pstTax,
          timeDiff
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const setCostHourlyTravelAction = (
  data,
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  timeTravel,
  timeDiff
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  const {discount, insurance, fuel} = data?.money;
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][travel]`,
        value: timeTravel
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${discount?.id}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${fuel?.id}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `discount[${discount?.id}][discountthree_p_cash_discount]`,
        value: newTotalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${discount?.id}][discountfive_p_seniors_discount]`,
        value: newTotalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${discount?.id}][discountten_p_mid_month_discount]`,
        value: newTotalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `insurance[${insurance?.id}][insurance_cost]`,
        value: newInsuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCostWithTaxes
      },
      {
        fieldId: `move_record[gst_hst]`,
        value: hstTax
      },
      // {
      //   fieldId: `move_record[pst]`,
      //   value: pstTax
      // },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setCostHourlyTravelDataSuccess(
          "MOVEDETAIL",
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          balanceDue,
          timeTravel,
          response.data,
          hstTax,
          // pstTax,
          timeDiff
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const setMinimumTotalTimeAction = (
  data,
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  minimumTotalTime,
  timeDiff
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  const {discount, fuel, insurance} = data?.money;
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][minimum_time]`,
        value: minimumTotalTime
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${discount?.id}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${fuel?.id}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${insurance?.id}][insurance_cost]`,
        value: newInsuranceCost
      },
      {
        fieldId: `discount[${discount?.id}][discountthree_p_cash_discount]`,
        value: newTotalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${discount?.id}][discountfive_p_seniors_discount]`,
        value: newTotalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${discount?.id}][discountten_p_mid_month_discount]`,
        value: newTotalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCostWithTaxes
      },
      {
        fieldId: `move_record[gst_hst]`,
        value: hstTax
      },
      // {
      //   fieldId: `move_record[pst]`,
      //   value: pstTax
      // },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
    if (response.status === "ok") {
      dispatch(
        setCostHourlyMinimumTotalTimeDataSuccess(
          "MOVEDETAIL",
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          balanceDue,
          minimumTotalTime,
          response.data,
          hstTax,
          // pstTax,
          timeDiff
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const setEstimatedWorkTimeAction = (
  data,
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCostCalculateThreePercent,
  newTotalCostCalculateFiveSeniorsPercent,
  newTotalCostCalculateTenMidMonthPercent,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue,
  estimatedWorkTime,
  timeDiff
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  const {discount, insurance, fuel} = data?.money;
  const { id: whenId } = data?.when?.details

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const fieldsToUpdate = [
      {
        fieldId: `move_record_date[${whenId}][estimation_time]`,
        value: estimatedWorkTime
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${discount?.id}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${discount?.id}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${fuel?.id}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${insurance?.id}][insurance_cost]`,
        value: newInsuranceCost
      },
      {
        fieldId: `discount[${discount?.id}][discountthree_p_cash_discount]`,
        value: newTotalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${discount?.id}][discountfive_p_seniors_discount]`,
        value: newTotalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${discount?.id}][discountten_p_mid_month_discount]`,
        value: newTotalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCostWithTaxes
      },
      {
        fieldId: `move_record[gst_hst]`,
        value: hstTax
      },
      // {
      //   fieldId: `move_record[pst]`,
      //   value: pstTax
      // },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );
  
    if (response.status === "ok") {
      dispatch(
        setEstimationTimeDataSuccess(
          "MOVEDETAIL",
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCostCalculateThreePercent,
          newTotalCostCalculateFiveSeniorsPercent,
          newTotalCostCalculateTenMidMonthPercent,
          totalCostWithTaxes,
          balanceDue,
          estimatedWorkTime,
          response.data,
          hstTax,
          // pstTax,
          timeDiff
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const setCompleteStage = moveRecordId => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await setCompleteStageAPI(token, company, moveRecordId);

    if (response.status === "ok") {
      dispatch(setCompleteStageDataSuccess("MOVEDETAIL", response.data));
    }
  } catch (err) {
    dispatch(getDataFailure("MOVEDETAIL"));
  }
};

export const setSendInvoiceStage = (moveRecordId, payNow) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await setSendInvoiceStageAPI(
      token,
      company,
      moveRecordId,
      payNow
    );
    if (response.status === "ok") {
      dispatch(setSendInvoiceStageDataSuccess("MOVEDETAIL", response.data));
    }
  } catch (err) {
    dispatch(getDataFailure("MOVEDETAIL"));
  }
};

export const moveDetailsAction = id => async dispatch => {
  dispatch(getData("MOVEDETAIL"));

  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");

  movedetails(token, company, id)
    .then(response => {
      if (response.status === "ok") {
        dispatch(getDataSuccess("MOVEDETAIL", response.data));
      }
    })
    .catch(err => {
      dispatch(getDataFailure("MOVEDETAIL"));
    });
};

/* Stair here */

export const setStairChargeTypeSuccess = (
  item,
  stairChargeType,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
) => ({
  type: SET_STAIR_CHARGE_TYPE_SUCCESS,
  item,
  stairChargeType,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
});

export const setStairChargeAmountSuccess = (
  item,
  stairChargeAmount,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
) => ({
  type: SET_STAIR_CHARGE_AMOUNT_SUCCESS,
  item,
  stairChargeAmount,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
});

const setStairChargeStairsSuccess = (
  item,
  stairChargeStairs,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
) => ({
  type: SET_STAIR_CHARGE_STAIRS_SUCCESS,
  item,
  stairChargeStairs,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  stairChargeCost,
  totalCostWithTaxes,
  hstTax,
  // pstTax,
  balanceDue
});

export const updateStairChargeType = (
  moveId,
  fieldsToUpdate,
  stairChargeType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setStairChargeTypeSuccess(
          "MOVEDETAIL",
          stairChargeType,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateStairChargeAmount = (
  moveId,
  fieldsToUpdate,
  stairChargeAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setStairChargeAmountSuccess(
          "MOVEDETAIL",
          stairChargeAmount,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (err) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const updateStairChargeStairs = (
  moveId,
  fieldsToUpdate,
  stairChargeStairs,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  newTotalCost,
  hstTax,
  // pstTax,
  newBalanceDue
) => async dispatch => {
  dispatch(updateData("MOVEDETAIL"));
  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await updateMoveDetails(
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      dispatch(
        setStairChargeStairsSuccess(
          "MOVEDETAIL",
          stairChargeStairs,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          hstTax,
          // pstTax,
          newBalanceDue
        )
      );
    } else {
      dispatch(updateDataError("MOVEDETAIL", response.error));
    }
  } catch (error) {
    dispatch(updateDataFailure("MOVEDETAIL"));
  }
};

export const confirmAction = moveId => async dispatch => {
  dispatch(getData("MOVEDETAIL"));

  try {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");
    const response = await confirm({ token, company, moveId });

    if (response.status) {
      dispatch(changeUnconfirm("MOVEDETAIL"));
    }
    // else {
    //   dispatch(updateDataError("MOVEDETAIL", response.error));
    // }
  } catch (error) {
    // dispatch(updateDataFailure("MOVEDETAIL"));
  }
};
