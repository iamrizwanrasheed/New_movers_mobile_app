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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
  }
}

function* updateSettlementCostAmount({
  moveId,
  fieldsToUpdate,
  settlementId,
  settlementAmount,
  totalCostWithTaxes,
  newBalanceDue,
  pstTax,
  hstTax,
  sendConfirm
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
        moveDetailsAction.set_settlement_amount_data_success({
          settlementId,
          settlementAmount,
          totalCostWithTaxes,
          newBalanceDue,
          pstTax,
          hstTax,
          sendConfirm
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
      yield put(
        moveDetailsAction.move_details_update_data_error(response.error)
      );
    }
  } catch (err) {
    // console.log(err);
    yield put(moveDetailsAction.move_details_update_data_failure());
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
          moveCostId,
          payment,
          newBalanceDue,
          receiverSelected,
          paymentTypeSelected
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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][start]`,
        value: timeStart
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
        value: newBalanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: newTotalCost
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
        moveDetailsAction.set_hourly_start_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newTotalCost,
          newBalanceDue,
          timeStart,
          // TODO: see
          data: response.data,
          subStage,
          hstTax,
          pstTax,
          timeDiff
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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][stop]`,
        value: timeStop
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
        moveDetailsAction.set_cost_hourly_stop_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          totalCostWithTaxes,
          balanceDue,
          timeStop,
          hstTax,
          pstTax,
          timeDiff,
          // TODO: see
          data: response.data,
          stop: "Stop" // Keep substage on stop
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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][breaks]`,
        value: timeBreak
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
        moveDetailsAction.set_cost_hourly_break_data_success({
          newMoveCost,
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          totalCostWithTaxes,
          balanceDue,
          timeBreak,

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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield put(AsyncStorage.getItem, "access_token");
    const company = yield put(AsyncStorage.getItem, "company");

    const fieldsToUpdate = [
      {
        fieldId: `cost_hourly[${moveCostId}][travel]`,
        value: timeTravel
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
        moveDetailsAction.set_cost_hourly_travel_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          totalCostWithTaxes,
          balanceDue,
          timeTravel,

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
