import { put, call } from "redux-saga/effects";
import { AsyncStorage } from "react-native";

import { updateMoveDetails } from "../../../../api";

import { Creators as moveDetailsAction } from "../index";

function* setMinimumTotalTimeAction({
  data: {
    moveId,
    moveCostId,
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
    minimumTotalTime,
    timeDiff
  }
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
        value: moveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: discount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: discount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: discount3Cost
      },
      {
        fieldId: `discount[${moveCostId}][discountthree_p_cash_discount]`,
        value: totalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${moveCostId}][discountfive_p_seniors_discount]`,
        value: totalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${moveCostId}][discountten_p_mid_month_discount]`,
        value: totalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: fuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
        value: insuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCost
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
          minimumTotalTime,
          timeDiff,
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
  data: {
    moveId,
    moveCostId,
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
    timeStart,
    timeStop,
    timeDiff
  }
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
        value: moveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: discount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: discount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: discount3Cost
      },
      {
        fieldId: `discount[${moveCostId}][discountthree_p_cash_discount]`,
        value: totalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${moveCostId}][discountfive_p_seniors_discount]`,
        value: totalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${moveCostId}][discountten_p_mid_month_discount]`,
        value: totalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: fuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
        value: insuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCost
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
          timeStart,
          timeStop,
          timeDiff,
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

function* setCostHourlyStopAction({
  data: {
    moveId,
    moveCostId,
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
    timeStop,
    timeDiff
  }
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
        value: moveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: discount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: discount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: discount3Cost
      },
      {
        fieldId: `discount[${moveCostId}][discountthree_p_cash_discount]`,
        value: totalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${moveCostId}][discountfive_p_seniors_discount]`,
        value: totalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${moveCostId}][discountten_p_mid_month_discount]`,
        value: totalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: fuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
        value: insuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCost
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
          moveId,
          moveCostId,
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
          timeStop,
          timeDiff,
          response: response.data,
          subStage: "Stop" // Keep substage on stop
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
  data: {
    moveId,
    moveCostId,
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
    timeDiff
  }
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
        value: moveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: discount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: discount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: discount3Cost
      },
      {
        fieldId: `discount[${moveCostId}][discountthree_p_cash_discount]`,
        value: totalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${moveCostId}][discountfive_p_seniors_discount]`,
        value: totalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${moveCostId}][discountten_p_mid_month_discount]`,
        value: totalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: fuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
        value: insuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCost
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
  data: {
    moveId,
    moveCostId,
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
    timeTravel,
    timeDiff
  }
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
        value: moveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: discount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: discount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: discount3Cost
      },
      {
        fieldId: `discount[${moveCostId}][discountthree_p_cash_discount]`,
        value: totalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${moveCostId}][discountfive_p_seniors_discount]`,
        value: totalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${moveCostId}][discountten_p_mid_month_discount]`,
        value: totalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: fuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
        value: insuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCost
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
          timeTravel,
          timeDiff,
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
  data: {
    moveId,
    moveCostId,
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
    estimatedWorkTime,
    timeDiff
  }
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
        value: moveCost
      },
      {
        fieldId: `discount[${moveCostId}][discount]`,
        value: discount1Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount2]`,
        value: discount2Cost
      },
      {
        fieldId: `discount[${moveCostId}][discount3]`,
        value: discount3Cost
      },
      {
        fieldId: `discount[${moveCostId}][discountthree_p_cash_discount]`,
        value: totalCostCalculateThreePercent
      },
      {
        fieldId: `discount[${moveCostId}][discountfive_p_seniors_discount]`,
        value: totalCostCalculateFiveSeniorsPercent
      },
      {
        fieldId: `discount[${moveCostId}][discountten_p_mid_month_discount]`,
        value: totalCostCalculateTenMidMonthPercent
      },
      {
        fieldId: `fuel_cost[${moveCostId}][fuel_cost]`,
        value: fuelCost
      },
      {
        fieldId: `insurance[${moveCostId}][insurance_cost]`,
        value: insuranceCost
      },
      {
        fieldId: `move_record[balance_due]`,
        value: balanceDue
      },
      {
        fieldId: `move_record[total_cost]`,
        value: totalCost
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
          estimatedWorkTime,
          timeDiff,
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

export {
  setCostHourlyStartAction,
  setCostHourlyStopAction,
  setCostHourlyBreakAction,
  setCostHourlyTravelAction,
  setMinimumTotalTimeAction,
  setEstimatedWorkTimeAction,
  updateMoveHourlyRate
};
