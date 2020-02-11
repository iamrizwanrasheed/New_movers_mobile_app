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
} from "./sagasFunctionsDisccount";

import {
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation
} from "./sagasFuelAndInsurance";

import {
  setCostHourlyStartAction,
  setCostHourlyStopAction,
  setCostHourlyBreakAction,
  setCostHourlyTravelAction
} from "./sagasCostHourly";

import {
  updatePackingAmount,
  updateOtherCostAmount,
  updateSurchargeCostAmount,
  updateTipCostAmount,
  updateSettlementCostAmount,
  updateFerryCostAmount,
  updatePaymentAmount
} from "./sagasCostAmount";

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
    yield put(moveDetailsAction.move_details_failure());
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
    newTotalCost,
    newBalanceDue
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  const token = yield call(AsyncStorage.getItem, "access_token");
  const company = yield call(AsyncStorage.getItem, "company");

  try {
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.update_move_cost_type_success({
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
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.update_move_hourly_rate_success({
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
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_deposit_success({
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
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_gst_tax_checked_success({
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
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_pst_tax_checked_success({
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
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

function* updateCharges({ moveId, fieldsToUpdate }) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(moveDetailsAction.update_charges_success());
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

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
        fieldId: `discount[${moveCostId}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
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
      {
        fieldId: `move_record[pst]`,
        value: pstTax
      },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_cost_hourly_minimum_total_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          totalCostWithTaxes,
          balanceDue,
          minimumTotalTime,

          hstTax,
          pstTax,
          timeDiff,
          // TODO: see
          data: response.data
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

    const fieldsToUpdate = [
      {
        fieldId: `move_record_date[${moveCostId}][estimation_time]`,
        value: estimatedWorkTime
      },
      {
        fieldId: `cost_hourly[${moveCostId}][move_cost]`,
        value: newMoveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: newDiscount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: newDiscount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: newDiscount3Cost
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: newFuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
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
      {
        fieldId: `move_record[pst]`,
        value: pstTax
      },
      {
        fieldId: `cost_hourly[${moveCostId}][hours]`,
        value: timeDiff
      }
    ];

    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_cost_hourly_minimum_total_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          totalCostWithTaxes,
          balanceDue,
          estimatedWorkTime,

          hstTax,
          pstTax,
          timeDiff,
          // TODO: see
          data: response.data
        })
      );
    } else {
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

function* setCompleteStage({ params: { moveRecordId } }) {
  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

    const response = yield call(
      setCompleteStageAPI,
      (token, company, moveRecordId)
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

function* setSendInvoiceStage({ params: { moveRecordId, payNow } }) {
  const token = yield put(AsyncStorage.getItem, "access_token");
  const company = yield put(AsyncStorage.getItem, "company");

  const response = yield call(
    setSendInvoiceStageAPI,
    (token, company, moveRecordId, payNow)
  );

  if (response.status === "ok") {
    yield put(
      moveDetailsAction.set_send_invoice_stage_data_success(response.data)
    );
  } else {
    yield put(moveDetailsAction.get_data_failure());
  }
}

function* moveDetailsAction({ id }) {
  const token = yield put(AsyncStorage.getItem, "access_token");
  const company = yield put(AsyncStorage.getItem, "company");

  const response = yield call(movedetails, (token, company, id));

  if (response.status === "ok") {
    yield put(moveDetailsAction.get_data_success(response.data));
  } else {
    yield put(moveDetailsAction.get_data_failure());
  }
}

export default all([
  takeLatest(Types.SET_CONFIRM_DATA_REQUEST, setConfirmAction),
  takeLatest(Types.MOVE_DETAILS_UPDATE_REQUEST, updateCostsSelected)
]);
