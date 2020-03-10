import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* updateStairChargeType({
  data: {
    moveId,
    fieldsToUpdate,
    stairChargeType,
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
  // dispatch(updateData("MOVEDETAIL"));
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
        moveDetailsAction.set_stair_charge_type_success({
          stairChargeType,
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

function* updateStairChargeAmount({
  data: {
    moveId,
    fieldsToUpdate,
    stairChargeAmount,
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
  // dispatch(updateData("MOVEDETAIL"));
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
        moveDetailsAction.set_stair_charge_amount_success({
          stairChargeAmount,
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

function* updateStairChargeStairs({
  data: {
    moveId,
    fieldsToUpdate,
    stairChargeStairs,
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
  // dispatch(updateData("MOVEDETAIL"));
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
        moveDetailsAction.set_stair_charge_stairs_success({
          stairChargeStairs,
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

export {
  updateStairChargeType,
  updateStairChargeAmount,
  updateStairChargeStairs
};
