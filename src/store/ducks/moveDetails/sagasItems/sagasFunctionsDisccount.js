import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* updateDiscount1Type({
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
        moveDetailsAction.set_discount_type1_success({
          discountType,
          moveCost: newMoveCost,
          discount1Cost: newDiscount1Cost,
          discount2Cost: newDiscount2Cost,
          discount3Cost: newDiscount3Cost,
          fuelCost: newFuelCost,
          insuranceCost: newInsuranceCost,
          stairChargeCost: newStairChargeCost,
          totalCostWithTaxes: newTotalCost,
          hstTax,
          pstTax,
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
        moveDetailsAction.set_discount_amount1_success({
          discountAmount,
          moveCost: newMoveCost,
          discount1Cost: newDiscount1Cost,
          discount2Cost: newDiscount2Cost,
          discount3Cost: newDiscount3Cost,
          fuelCost: newFuelCost,
          insuranceCost: newInsuranceCost,
          stairChargeCost: newStairChargeCost,
          totalCostWithTaxes: newTotalCost,
          hstTax,
          pstTax,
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

function* updateDiscount1Notes({ moveId, fieldsToUpdate, discountNote }) {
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
        moveDetailsAction.set_discount_notes1_success({
          discountNote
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
        moveDetailsAction.set_discount_type2_success({
          discountType,
          moveCost: newMoveCost,
          discount1Cost: newDiscount1Cost,
          discount2Cost: newDiscount2Cost,
          discount3Cost: newDiscount3Cost,
          fuelCost: newFuelCost,
          insuranceCost: newInsuranceCost,
          stairChargeCost: newStairChargeCost,
          totalCostWithTaxes: newTotalCost,
          hstTax,
          pstTax,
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
        moveDetailsAction.set_discount_amount2_success({
          discountAmount,
          moveCost: newMoveCost,
          discount1Cost: newDiscount1Cost,
          discount2Cost: newDiscount2Cost,
          discount3Cost: newDiscount3Cost,
          fuelCost: newFuelCost,
          insuranceCost: newInsuranceCost,
          stairChargeCost: newStairChargeCost,
          totalCostWithTaxes: newTotalCost,
          hstTax,
          pstTax,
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

function* updateDiscount2Notes({ moveId, fieldsToUpdate, discountNote }) {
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
        moveDetailsAction.set_discount_note2_success({
          discountNote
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
        moveDetailsAction.set_discount_type3_success({
          discountType,
          moveCost: newMoveCost,
          discount1Cost: newDiscount1Cost,
          discount2Cost: newDiscount2Cost,
          discount3Cost: newDiscount3Cost,
          fuelCost: newFuelCost,
          insuranceCost: newInsuranceCost,
          stairChargeCost: newStairChargeCost,
          totalCostWithTaxes: newTotalCost,
          hstTax,
          pstTax,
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
        moveDetailsAction.set_discount_amount3_success({
          discountAmount,
          moveCost: newMoveCost,
          discount1Cost: newDiscount1Cost,
          discount2Cost: newDiscount2Cost,
          discount3Cost: newDiscount3Cost,
          fuelCost: newFuelCost,
          insuranceCost: newInsuranceCost,
          stairChargeCost: newStairChargeCost,
          totalCostWithTaxes: newTotalCost,
          hstTax,
          pstTax,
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

function* updateDiscount3Notes({ moveId, fieldsToUpdate, discountNote }) {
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
        moveDetailsAction.set_discount_notes3_success({
          discountNote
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
  updateDiscount1Type,
  updateDiscount1Amount,
  updateDiscount1Notes,
  updateDiscount2Type,
  updateDiscount2Amount,
  updateDiscount2Notes,
  updateDiscount3Type,
  updateDiscount3Amount,
  updateDiscount3Notes
};
