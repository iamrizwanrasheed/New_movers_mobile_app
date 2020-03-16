import { all, put, takeLatest, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import {
  movedetails,
  setConfirmAPI,
  setCompleteStageAPI,
  setSendInvoiceStageAPI,
  updateMoveDetails
} from "../../../api";

import { Creators as moveDetailsAction, Types } from "./index";

import {
  updateDiscount1Type,
  updateDiscount1Amount,
  updateDiscount1Notes,
  updateDiscount2Type,
  updateDiscount2Amount,
  updateDiscount2Notes,
  updateDiscount3Type,
  updateDiscount3Amount,
  updateDiscount3Notes
} from "./sagasItems/sagasFunctionsDisccount";

import {
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation
} from "./sagasItems/sagasFuelAndInsurance";

import {
  setMinimumTotalTimeAction,
  setCostHourlyStartAction,
  setCostHourlyStopAction,
  setCostHourlyBreakAction,
  setCostHourlyTravelAction,
  updateMoveHourlyRate,
  setEstimatedWorkTimeAction
} from "./sagasItems/sagasCostHourly";

import {
  updatePackingAmount,
  updateOtherCostAmount,
  updateSurchargeCostAmount,
  updateTipCostAmount,
  updateSettlementCostAmount,
  updatePaymentAmount,
  updateFerryCostAmount,
  updateDeposit
} from "./sagasItems/sagasCostAmount";

import {
  updateStairChargeType,
  updateStairChargeAmount,
  updateStairChargeStairs
} from "./sagasItems/sagasStairCharge";

function* setConfirmDataRequest({ moveRecordId }) {
  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");

  try {
    const response = yield call(setConfirmAPI, token, company, moveRecordId);

    if (response.status === "ok") {
      yield put(moveDetailsAction.set_confirm_data_success(response.data));
    } else {
      yield put(moveDetailsAction.move_details_feching_error(response.error));
    }
  } catch (err) {
    yield put(moveDetailsAction.move_details_feching_failure());
  }
}

function* moveDetails({ id }) {
  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(movedetails, token, company, id);

    if (response.status === "ok") {
      yield put(moveDetailsAction.move_details_feching_success(response.data));
    } else {
      yield put(moveDetailsAction.move_details_feching_failure());
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_feching_error());
  }
}

function* setCompleteStage({ data: { moveRecordId } }) {
  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

    const response = yield call(
      setCompleteStageAPI,
      token,
      company,
      moveRecordId
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_complete_stage_data_success(response.data)
      );
    } else {
      yield put(moveDetailsAction.get_data_failure());
    }
  } catch (err) {
    // console.log(err);
  }
}

function* setSendInvoiceStage({ data: { moveRecordId, payNow } }) {
  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");

  const response = yield call(
    setSendInvoiceStageAPI,
    token,
    company,
    moveRecordId,
    payNow
  );

  if (response.status === "ok") {
    yield put(
      moveDetailsAction.set_send_invoice_stage_data_success(response.data)
    );
  } else {
    yield put(moveDetailsAction.get_data_failure());
  }
}

function* updateGstTaxChecked({
  data: {
    moveId,
    fieldsToUpdate,
    gstTaxChecked,
    moveCost,
    discount1Cost,
    discount2Cost,
    discount3Cost,
    fuelCost,
    insuranceCost,
    stairChargeCost,
    totalCost,
    hstTax,
    pstTax,
    balanceDue
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_gst_tax_checked_success({
          gstTaxChecked,
          moveCost,
          discount1Cost,
          discount2Cost,
          discount3Cost,
          fuelCost,
          insuranceCost,
          stairChargeCost,
          totalCost,
          hstTax,
          pstTax,
          balanceDue
        })
      );
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_failure());
  }
}

function* updatePstTaxChecked({
  data: {
    moveId,
    fieldsToUpdate,
    pstTaxChecked,
    moveCost,
    discount1Cost,
    discount2Cost,
    discount3Cost,
    fuelCost,
    insuranceCost,
    stairChargeCost,
    totalCost,
    hstTax,
    pstTax,
    balanceDue
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_pst_tax_checked_success({
          pstTaxChecked,
          moveCost,
          discount1Cost,
          discount2Cost,
          discount3Cost,
          fuelCost,
          insuranceCost,
          stairChargeCost,
          totalCost,
          hstTax,
          pstTax,
          balanceDue
        })
      );
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_failure());
  }
}

function* updateCostsSelected({
  data: {
    moveId,
    fieldsToUpdate,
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
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");

  try {
    const response = yield call(
      updateMoveDetails,
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_costs_selected_success({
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
        })
      );
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {
    yield put(moveDetailsAction.move_details_update_failure());
  }
}

function* updateMoveCostType({
  data: {
    moveId,
    fieldsToUpdate,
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
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.move_cost_type_success({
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
        })
      );
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_failure());
  }
}

function* updateCharges({ data: { moveId, fieldsToUpdate } }) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(moveDetailsAction.update_charges_success());
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_failure());
  }
}

// function* moveDetailsAction({ id }) {
//   const token = yield call(AsyncStorage.getItem, "access_token");
//   const company = yield call(AsyncStorage.getItem, "company");

//   const response = yield call(movedetails, (token, company, id));

//   if (response.status === "ok") {
//     yield put(moveDetailsAction.get_data_success(response.data));
//   } else {
//     yield put(moveDetailsAction.get_data_failure());
//   }
// }

export default all([
  takeLatest(Types.MOVE_DETAILS_FECHING_DATA, moveDetails),
  takeLatest(Types.CALL_SET_CONFIRM_DATA, setConfirmDataRequest),
  // takeLatest(Types.MOVE_DETAILS_UPDATE_REQUEST, updateCostsSelected),
  takeLatest(
    Types.CALL_SET_COST_HOURLY_MINIMUM_TOTAL_TIME_DATA_SUCCESS,
    setMinimumTotalTimeAction
  ),
  takeLatest(
    Types.CALL_SET_COST_HOURLY_START_DATA_SUCCESS,
    setCostHourlyStartAction
  ),
  takeLatest(
    Types.CALL_SET_COST_HOURLY_STOP_DATA_SUCCESS,
    setCostHourlyStopAction
  ),
  takeLatest(
    Types.CALL_SET_COST_HOURLY_BREAK_DATA_SUCCESS,
    setCostHourlyBreakAction
  ),
  takeLatest(
    Types.CALL_SET_COST_HOURLY_TRAVEL_DATA_SUCCESS,
    setCostHourlyTravelAction
  ),
  takeLatest(Types.CALL_SET_MOVE_HOURLY_RATE_SUCCESS, updateMoveHourlyRate),

  takeLatest(
    Types.CALL_SET_ESTIMATION_TIME_DATA_SUCCESS,
    setEstimatedWorkTimeAction
  ),
  //
  takeLatest(Types.CALL_SET_PACKING_AMOUNT_DATA_SUCCESS, updatePackingAmount),
  takeLatest(
    Types.CALL_SET_OTHERS_COST_AMOUNT_DATA_SUCCESS,
    updateOtherCostAmount
  ),
  takeLatest(
    Types.CALL_SET_SURCHARGE_COST_AMOUNT_DATA_SUCCESS,
    updateSurchargeCostAmount
  ),
  takeLatest(Types.CALL_SET_TIP_AMOUNT_DATA_SUCCESS, updateTipCostAmount),
  takeLatest(
    Types.CALL_SET_SETTLEMENT_AMOUNT_DATA_SUCCESS,
    updateSettlementCostAmount
  ),
  takeLatest(Types.CALL_SET_PAYMENT_AMOUNT_DATA_SUCCESS, updatePaymentAmount),
  takeLatest(Types.CALL_SET_FERRY_AMOUNT_SUCCESS, updateFerryCostAmount),
  takeLatest(Types.CALL_SET_DEPOSIT_AMOUNT_SUCCESS, updateDeposit),
  //
  takeLatest(Types.CALL_SET_DISCOUNT_TYPE1_SUCCESS, updateDiscount1Type),
  takeLatest(Types.CALL_SET_DISCOUNT_AMOUNT1_SUCCESS, updateDiscount1Amount),
  takeLatest(Types.CALL_SET_DISCOUNT_NOTES1_SUCCESS, updateDiscount1Notes),
  takeLatest(Types.CALL_SET_DISCOUNT_TYPE2_SUCCESS, updateDiscount2Type),
  takeLatest(Types.CALL_SET_DISCOUNT_AMOUNT2_SUCCESS, updateDiscount2Amount),
  takeLatest(Types.CALL_SET_DISCOUNT_NOTES2_SUCCESS, updateDiscount2Notes),
  takeLatest(Types.CALL_SET_DISCOUNT_TYPE3_SUCCESS, updateDiscount3Type),
  takeLatest(Types.CALL_SET_DISCOUNT_AMOUNT3_SUCCESS, updateDiscount3Amount),
  takeLatest(Types.CALL_SET_DISCOUNT_NOTES3_SUCCESS, updateDiscount3Notes),
  //
  takeLatest(Types.CALL_SET_FUEL_TYPE_SUCCESS, updateFuelType),
  takeLatest(Types.CALL_SET_FUEL_AMOUNT_SUCCESS, updateFuelAmount),
  takeLatest(Types.CALL_SET_FUEL_KILOMETERS_SUCCESS, updateFuelKilometers),
  takeLatest(Types.CALL_SET_INSURANCE_TYPE_SUCCESS, updateInsuranceType),
  takeLatest(Types.CALL_SET_INSURANCE_AMOUNT_SUCCESS, updateInsuranceAmount),
  takeLatest(
    Types.CALL_SET_INSURANCE_VALUATION_SUCCESS,
    updateInsuranceValuation
  ),
  //
  takeLatest(Types.CALL_SET_COMPLETE_STAGE_DATA_SUCCESS, setCompleteStage),
  takeLatest(
    Types.CALL_SET_SEND_INVOICE_STAGE_DATA_SUCCESS,
    setSendInvoiceStage
  ),
  takeLatest(Types.CALL_SET_GST_TAX_CHECKED_SUCCESS, updateGstTaxChecked),
  takeLatest(Types.CALL_SET_PST_TAX_CHECKED_SUCCESS, updatePstTaxChecked),
  //
  takeLatest(Types.CALL_SET_COSTS_SELECTED_SUCCESS, updateCostsSelected),
  takeLatest(Types.CALL_UPDATE_CHARGES_SUCCESS, updateCharges),
  takeLatest(Types.CALL_MOVE_COST_TYPE_SUCCESS, updateMoveCostType),
  //
  takeLatest(Types.CALL_SET_STAIR_CHARGE_TYPE_SUCCESS, updateStairChargeType),
  takeLatest(
    Types.CALL_SET_STAIR_CHARGE_AMOUNT_SUCCESS,
    updateStairChargeAmount
  ),
  takeLatest(
    Types.CALL_SET_STAIR_CHARGE_STAIRS_SUCCESS,
    updateStairChargeStairs
  )
]);
