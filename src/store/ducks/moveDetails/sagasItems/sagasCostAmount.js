import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* updatePackingAmount({
  moveId,
  fieldsToUpdate,
  newPackingCost,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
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
        moveDetailsAction.set_packing_amount_data_success({
          newPackingCost,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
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

function* updateOtherCostAmount({
  moveId,
  fieldsToUpdate,
  newOtherCost,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    console.log(moveDetailsAction);

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_others_cost_amount_data_success({
          newOtherCost,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
        })
      );
    } else {
      yield put(moveDetailsAction.move_details_update_error(response.error));
    }
  } catch (err) {
    console.log(err);
    yield put(moveDetailsAction.move_details_update_failure());
  }
}

function* updateSurchargeCostAmount({
  moveId,
  fieldsToUpdate,
  newSurchargeCost,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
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
        moveDetailsAction.set_surcharge_cost_amount_data_success({
          newSurchargeCost,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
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

function* updateTipCostAmount({
  moveId,
  fieldsToUpdate,
  newTipAmount,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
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
        moveDetailsAction.set_tip_amount_data_success({
          newTipAmount,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  const params = [];
  params.push(`send_settlement_mail=${sendConfirm}`);
  params.push(`move_record_settlement_id=${settlementId}`);

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, params)
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_settlement_amount_data_success({
          settlementAmount,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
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

function* updatePaymentAmount({
  moveId,
  moveCostId,
  payment,
  newBalanceDue,
  receiverSelected,
  paymentTypeSelected
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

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

    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_payment_amount_data_success({
          payment,
          newBalanceDue,
          receiverSelected,
          paymentTypeSelected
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

function* updateFerryCostAmount({
  moveId,
  fieldsToUpdate,
  ferryAmount,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax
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
        moveDetailsAction.set_ferry_amount_success({
          ferryAmount,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax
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
  newStairChargeCost,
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
          balanceDue: newBalanceDue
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

export {
  updatePackingAmount,
  updateOtherCostAmount,
  updateSurchargeCostAmount,
  updateTipCostAmount,
  updateSettlementCostAmount,
  updatePaymentAmount,
  updateFerryCostAmount,
  updateDeposit
};
