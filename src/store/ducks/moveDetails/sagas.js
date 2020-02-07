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

function* setConfirmAction({ moveRecordId }) {
  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");

  try {
    const response = yield call(setConfirmAPI, token, company, moveRecordId);

    if (response.status === "ok") {
      yield put(moveDetailsAction.set_confirm_data_success(response.data));
    } else {
      yield put(moveDetailsAction.move_details_error(response.error));
    }
  } catch (err) {
    console.log(err);
  }
  details_;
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
    newTotalCost,
    newBalanceDue
  }
}) {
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
          newTotalCost,
          newBalanceDue
        })
      );
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {}
}

function* updateDiscount1Type({
  data: {
    moveId,
    fieldsToUpdate,
    discountType,
    newMoveCost,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
    newTotalCost,
    hstTax,
    pstTax,
    newBalanceDue
  }
}) {}

function* updateDiscount1Amount({
  moveId,
  fieldsToUpdate,
  discountAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateDiscount1Notes({ moveId, fieldsToUpdate, discountNote }) {}

function* updateDiscount2Type({
  moveId,
  fieldsToUpdate,
  discountType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateDiscount2Amount({
  moveId,
  fieldsToUpdate,
  discountAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateDiscount2Notes({ moveId, fieldsToUpdate, discountNote }) {}

function* updateDiscount3Type({
  moveId,
  fieldsToUpdate,
  discountType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateDiscount3Amount({
  moveId,
  fieldsToUpdate,
  discountAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateDiscount3Notes({ moveId, fieldsToUpdate, discountNote }) {}

function* updateFuelType({
  moveId,
  fieldsToUpdate,
  fuelType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateFuelAmount({
  moveId,
  fieldsToUpdate,
  fuelAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateFuelKilometers({
  moveId,
  fieldsToUpdate,
  fuelKilometers,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateInsuranceType({
  moveId,
  fieldsToUpdate,
  insuranceType,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateInsuranceAmount({
  moveId,
  fieldsToUpdate,
  insuranceAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateInsuranceValuation({
  moveId,
  fieldsToUpdate,
  insuranceValuation,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateMoveCostType({
  moveId,
  fieldsToUpdate,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeDiffFormatted
}) {}

function* updateMoveHourlyRate({
  moveId,
  fieldsToUpdate,
  value,
  moveCost,
  discount1Cost,
  discount2Cost,
  discount3Cost,
  fuelCost,
  insuranceCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeDiffFormatted
}) {}

function* updateDeposit({
  moveId,
  fieldsToUpdate,
  depositAmount,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateGstTaxChecked({
  moveId,
  fieldsToUpdate,
  gstTaxChecked,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updatePstTaxChecked({
  moveId,
  fieldsToUpdate,
  pstTaxChecked,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue
}) {}

function* updateCharges({ moveId, fieldsToUpdate }) {}

function* updatePackingAmount({
  moveId,
  fieldsToUpdate,
  newPackingCost,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
}) {}

function* updateOtherCostAmount({
  moveId,
  fieldsToUpdate,
  newOtherCost,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
}) {}

function* updateSurchargeCostAmount({
  moveId,
  fieldsToUpdate,
  newSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
}) {}

function* updateTipCostAmount({
  moveId,
  fieldsToUpdate,
  newTipAmount,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
}) {}

function* updateSettlementCostAmount({
  moveId,
  settlementId,
  fieldsToUpdate,
  settlementAmount,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax,
  sendConfirm
}) {}

function* updateFerryCostAmount({
  moveId,
  fieldsToUpdate,
  ferryAmount,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
}) {}

function* updatePaymentAmount({
  moveId,
  moveCostId,
  payment,
  newBalanceDue,
  receiverSelected,
  paymentTypeSelected
}) {}

function* setCostHourlyStartAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  hstTax,
  pstTax,
  newBalanceDue,
  timeStart,
  subStage,
  timeDiff
}) {}

function* setCostHourlyStopAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeStop,
  timeDiff
}) {}

function* setCostHourlyBreakAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeBreak,
  timeDiff
}) {}

function* setCostHourlyTravelAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeTravel,
  timeDiff
}) {}

function* setMinimumTotalTimeAction({
  params: {
    moveId,
    moveCostId,
    newMoveCost,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
    totalCostWithTaxes,
    hstTax,
    pstTax,
    balanceDue,
    minimumTotalTime,
    timeDiff
  }
}) {}

function* setEstimatedWorkTimeAction({
  params: {
    moveId,
    moveCostId,
    newMoveCost,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
    totalCostWithTaxes,
    hstTax,
    pstTax,
    balanceDue,
    estimatedWorkTime,
    timeDiff
  }
}) {}

function* setCompleteStage({ params: { moveRecordId } }) {}

function* setSendInvoiceStage({ params: { moveRecordId, payNow } }) {}

function* moveDetailsAction({ id }) {}

export default all([
  takeLatest(Types.SET_CONFIRM_DATA_REQUEST, setConfirmAction),
  takeLatest(Types.MOVE_DETAILS_UPDATE_REQUEST, updateCostsSelected)
]);
