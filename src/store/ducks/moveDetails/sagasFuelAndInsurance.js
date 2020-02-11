import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../api";

import { Creators as moveDetailsAction } from "./index";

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
        moveDetailsAction.set_fuel_type_success({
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
        moveDetailsAction.set_fuel_amount_success({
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
        moveDetailsAction.set_fuel_kilometers_success({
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
        moveDetailsAction.set_insurance_type_success({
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
        moveDetailsAction.set_insurance_amount_success({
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
        moveDetailsAction.set_insurance_valuation_success({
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

export {
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation
};
