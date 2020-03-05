import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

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
        moveDetailsAction.set_fuel_type_success({
          fuelType,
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
        moveDetailsAction.set_fuel_amount_success({
          fuelAmount,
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
        moveDetailsAction.set_fuel_kilometers_success({
          fuelKilometers,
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
        moveDetailsAction.set_insurance_type_success({
          insuranceType,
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
        moveDetailsAction.set_insurance_amount_success({
          insuranceAmount,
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
        moveDetailsAction.set_insurance_valuation_success({
          insuranceValuation,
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

export {
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  updateInsuranceType,
  updateInsuranceAmount,
  updateInsuranceValuation
};
