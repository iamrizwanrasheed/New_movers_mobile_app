import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* setMinimumTotalTimeAction({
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
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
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
          response: response.data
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

function* setCostHourlyStartAction({
  moveId,
  moveCostId,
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
  newBalanceDue,
  timeStart,
  subStage,
  timeDiff
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_cost_hourly_start_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          newTotalCost,
          newBalanceDue,
          timeStart,
          response: response.data,
          subStage,
          hstTax,
          pstTax,
          timeDiff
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

function* setCostHourlyStopAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeStop,
  timeDiff
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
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
          newStairChargeCost,
          totalCostWithTaxes,
          balanceDue,
          timeStop,
          response: response.data,
          subStage: "Stop", // Keep substage on stop
          hstTax,
          pstTax,
          timeDiff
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
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_cost_hourly_break_data_success({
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
          response: response.data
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

function* setCostHourlyTravelAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  timeTravel,
  timeDiff
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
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
          newStairChargeCost,
          totalCostWithTaxes,
          balanceDue,
          timeTravel,
          response: response.data,
          hstTax,
          pstTax,
          timeDiff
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

function* updateMoveHourlyRate({
  data: {
    moveId,
    fieldsToUpdate,
    hourlyRate,
    moveCost,
    discount1Cost,
    discount2Cost,
    discount3Cost,
    fuelCost,
    insuranceCost,
    stairChargeCost,
    totalCostCalculateThreePercent,
    totalCostCalculateFiveSeniorsPercent,
    totalCostCalculateTenMidMonthPercent,
    totalCost,
    hstTax,
    pstTax,
    balanceDue,
    timeBreak,
    timeDiffFormatted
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
        moveDetailsAction.set_move_hourly_rate_success({
          hourlyRate,
          moveCost,
          discount1Cost,
          discount2Cost,
          discount3Cost,
          fuelCost,
          insuranceCost,
          stairChargeCost,
          totalCostCalculateThreePercent,
          totalCostCalculateFiveSeniorsPercent,
          totalCostCalculateTenMidMonthPercent,
          totalCost,
          hstTax,
          pstTax,
          balanceDue,
          timeBreak,
          timeDiffFormatted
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

function* setEstimatedWorkTimeAction({
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newStairChargeCost,
  totalCostWithTaxes,
  hstTax,
  pstTax,
  balanceDue,
  estimatedWorkTime,
  timeDiff
}) {
  yield put(moveDetailsAction.move_details_update_data());

  try {
    const token = yield call(AsyncStorage.getItem, "access_token");
    const company = yield call(AsyncStorage.getItem, "company");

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
      token,
      company,
      moveId,
      fieldsToUpdate,
      []
    );

    if (response.status === "ok") {
      yield put(
        moveDetailsAction.set_estimation_time_data_success({
          newMoveCost,
          newDiscount1Cost,
          newDiscount2Cost,
          newDiscount3Cost,
          newFuelCost,
          newInsuranceCost,
          newStairChargeCost,
          totalCostWithTaxes,
          balanceDue,
          estimatedWorkTime,
          response: response.data,
          hstTax,
          pstTax,
          timeDiff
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
  setCostHourlyStartAction,
  setCostHourlyStopAction,
  setCostHourlyBreakAction,
  setCostHourlyTravelAction,
  setMinimumTotalTimeAction,
  setEstimatedWorkTimeAction,
  updateMoveHourlyRate
};
