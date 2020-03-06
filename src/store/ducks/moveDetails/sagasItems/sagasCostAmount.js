import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* updatePackingAmount({
  data: {
    moveId,
    fieldsToUpdate,
    packingCost,
    totalCostWithTaxes,
    balanceDue,
    pstTax,
    hstTax
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_packing_amount_data_success({
          packingCost,
          totalCostWithTaxes,
          balanceDue,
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
  data: {
    moveId,
    fieldsToUpdate,
    otherCost,
    totalCostWithTaxes,
    balanceDue,
    pstTax,
    hstTax
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_others_cost_amount_data_success({
          otherCost,
          totalCostWithTaxes,
          balanceDue,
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

function* updateSurchargeCostAmount({
  data: {
    moveId,
    fieldsToUpdate,
    surchargeCost,
    totalCostWithTaxes,
    balanceDue,
    pstTax,
    hstTax
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_surcharge_cost_amount_data_success({
          surchargeCost,
          totalCostWithTaxes,
          balanceDue,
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
  data: {
    moveId,
    fieldsToUpdate,
    tipAmount,
    totalCostWithTaxes,
    balanceDue,
    pstTax,
    hstTax
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_tip_amount_data_success({
          tipAmount,
          totalCostWithTaxes,
          balanceDue,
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
  data: {
    moveId,
    settlementId,
    fieldsToUpdate,
    settlementAmount,
    totalCostWithTaxes,
    balanceDue,
    pstTax,
    hstTax,
    sendConfirm
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  const params = [];
  params.push(`send_settlement_mail=${sendConfirm}`);
  params.push(`move_record_settlement_id=${settlementId}`);

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, params)
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_settlement_amount_data_success({
          settlementAmount,
          totalCostWithTaxes,
          balanceDue,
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
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
  data: {
    moveId,
    fieldsToUpdate,
    ferryAmount,
    totalCostWithTaxes,
    balanceDue,
    pstTax,
    hstTax
  }
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");
    const response = yield call(
      updateMoveDetails,
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_ferry_amount_success({
          ferryAmount,
          totalCostWithTaxes,
          balanceDue,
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
  data: {
    moveId,
    fieldsToUpdate,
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
      (token, company, moveId, fieldsToUpdate, [])
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_deposit_success({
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
