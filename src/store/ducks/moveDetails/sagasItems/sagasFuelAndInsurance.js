import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* updateFuelType({
  data: {
    moveId,
    fieldsToUpdate,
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
        moveDetailsAction.set_fuel_type_success({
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

function* updateFuelAmount({
  data: {
    moveId,
    fieldsToUpdate,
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
        moveDetailsAction.set_fuel_amount_success({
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

function* updateFuelKilometers({
  data: {
    moveId,
    fieldsToUpdate,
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
        moveDetailsAction.set_fuel_kilometers_success({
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

function* updateInsuranceType({
  data: {
    moveId,
    fieldsToUpdate,
    insuranceType,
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
        moveDetailsAction.set_insurance_type_success({
          insuranceType,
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

function* updateInsuranceAmount({
  data: {
    moveId,
    fieldsToUpdate,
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
        moveDetailsAction.set_insurance_amount_success({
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

function* updateInsuranceValuation({
  data: {
    moveId,
    fieldsToUpdate,
    insuranceValuation,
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
        moveDetailsAction.set_insurance_valuation_success({
          insuranceValuation,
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
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation
};
