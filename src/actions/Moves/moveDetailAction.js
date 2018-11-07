import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  UPDATING_DATA,
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COMPLETE_STAGE_DATA_SUCCESS,
  GET_PAYMENT_STATE_DATA_SUCCESS,
  SET_PACKING_AMOUNT_DATA_SUCCESS,
  SET_OTHER_COST_AMOUNT_DATA_SUCCESS,
  SET_SURCHARGE_AMOUNT_DATA_SUCCESS,
  SET_FUEL_COST_AMOUNT_DATA_SUCCESS,
  SET_COSTS_SELECTED_SUCCESS,
  UPDATING_DATA_ERROR,
  UPDATING_DATA_FAILURE
} from "../../constants/ActionType";
import {
  movedetails,
  setConfirmAPI,
  setCompleteStageAPI,
  updateMoveDetails
} from "../../api";
import { AsyncStorage } from "react-native";

export const getData = item => {
  return {
    type: FETCHING_DATA,
    item
  };
};

export const getDataSuccess = (item, data = null) => {
  return {
    type: FETCHING_DATA_SUCCESS,
    item,
    data
  };
};

export const getDataError = (item, error) => {
  return {
    type: FETCHING_DATA_ERROR,
    item,
    error
  };
};

export const getDataFailure = item => {
  return {
    type: FETCHING_DATA_FAILURE,
    item
  };
};

export const updateData = item => {
  return {
    type: UPDATING_DATA,
    item
  };
};

export const updateDataFailure = item => {
  return {
    type: UPDATING_DATA_FAILURE,
    item
  };
};

export const updateDataError = (item, error) => {
  return {
    type: UPDATING_DATA_ERROR,
    item,
    error
  };
};

export const toggleStaff = id => {
  return {
    type: "TOGGLE_DATA",
    item: "STAFFS",
    id
  };
};

export const setConfirmDataSuccess = (item, response) => {
  return {
    type: SET_CONFIRM_DATA_SUCCESS,
    item,
    response
  };
};

export const setCostsSelectedSuccess = (
  item,
  fieldsSelected,
  newTotalCost,
  newBalanceDue
) => {
  return {
    type: SET_COSTS_SELECTED_SUCCESS,
    item,
    fieldsSelected,
    newTotalCost,
    newBalanceDue
  };
};

export const setCostHourlyStartDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  newBalanceDue,
  timeStart,
  response,
  subStage
) => {
  return {
    type: SET_COST_HOURLY_START_DATA_SUCCESS,
    item,
    newMoveCost,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
    newTotalCost,
    newBalanceDue,
    timeStart,
    subStage,
    response
  };
};

export const setCostHourlyStopDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  newBalanceDue,
  timeStop,
  response,
  subStage
) => {
  return {
    type: SET_COST_HOURLY_STOP_DATA_SUCCESS,
    item,
    newMoveCost,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
    newTotalCost,
    newBalanceDue,
    timeStop,
    subStage,
    response
  };
};

export const setCostHourlyBreakDataSuccess = (
  item,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  newBalanceDue,
  timeBreak,
  response
) => {
  return {
    type: SET_COST_HOURLY_BREAK_DATA_SUCCESS,
    item,
    newMoveCost,
    newDiscount1Cost,
    newDiscount2Cost,
    newDiscount3Cost,
    newFuelCost,
    newInsuranceCost,
    newTotalCost,
    newBalanceDue,
    timeBreak,
    response
  };
};

export const setPackingAmountDataSuccess = (
  item,
  newPackingCost,
  newTotalCost,
  newBalanceDue
) => {
  return {
    type: SET_PACKING_AMOUNT_DATA_SUCCESS,
    item,
    newPackingCost,
    newTotalCost,
    newBalanceDue
  };
};

export const setOtherCostAmountDataSuccess = (
  item,
  newOtherCost,
  newTotalCost,
  newBalanceDue
) => {
  return {
    type: SET_OTHER_COST_AMOUNT_DATA_SUCCESS,
    item,
    newOtherCost,
    newTotalCost,
    newBalanceDue
  };
};

export const setSurchargeCostAmountDataSuccess = (
  item,
  newSurchargeCost,
  newTotalCost,
  newBalanceDue
) => {
  return {
    type: SET_SURCHARGE_AMOUNT_DATA_SUCCESS,
    item,
    newSurchargeCost,
    newTotalCost,
    newBalanceDue
  };
};

export const setFuelCostAmountDataSuccess = (
  item,
  newFuelCost,
  newTotalCost,
  newBalanceDue
) => {
  return {
    type: SET_FUEL_COST_AMOUNT_DATA_SUCCESS,
    item,
    newFuelCost,
    newTotalCost,
    newBalanceDue
  };
};

export const setCompleteStageDataSuccess = (item, data = null) => {
  return {
    type: SET_COMPLETE_STAGE_DATA_SUCCESS,
    item,
    data
  };
};

export const getPaymentStateDataSuccess = (item, data = null) => {
  return {
    type: GET_PAYMENT_STATE_DATA_SUCCESS,
    item,
    data
  };
};

export const setConfirmAction = move_record_id => {
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      setConfirmAPI(token, move_record_id)
        .then(response => {
          console.log("setConfirmResponse", response);
          if (response.status == "ok") {
            console.log("dispatching CONFIRMDATASUSCCCESS");
            dispatch(setConfirmDataSuccess("MOVEDETAIL", response.data));
          } else {
            dispatch(getDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const updateCostsSelected = (
  moveId,
  fieldsToUpdate,
  newTotalCost,
  newBalanceDue
) => {
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateCostSelected", response);
          if (response.status == "ok") {
            dispatch(
              setCostsSelectedSuccess(
                "MOVEDETAIL",
                fieldsToUpdate,
                newTotalCost,
                newBalanceDue
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const updateCharges = (moveId, fieldsToUpdate) => {
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateChargesID", response);
          if (response.status == "ok") {
            dispatch(updateChargesSuccess("MOVEDETAIL"));
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const updatePackingAmount = (
  moveId,
  fieldsToUpdate,
  newPackingCost,
  newTotalCost,
  newBalanceDue
) => {
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateMoveDetails response:", response);
          if (response.status == "ok") {
            dispatch(
              setPackingAmountDataSuccess(
                "MOVEDETAIL",
                newPackingCost,
                newTotalCost,
                newBalanceDue
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const updateOtherCostAmount = (
  moveId,
  fieldsToUpdate,
  newOtherCost,
  newTotalCost,
  newBalanceDue
) => {
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateMoveDetails response:", response);
          if (response.status == "ok") {
            dispatch(
              setOtherCostAmountDataSuccess(
                "MOVEDETAIL",
                newOtherCost,
                newTotalCost,
                newBalanceDue
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const updateSurchargeCostAmount = (
  moveId,
  fieldsToUpdate,
  newSurchargeCost,
  newTotalCost,
  newBalanceDue
) => {
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateMoveDetails response:", response);
          if (response.status == "ok") {
            dispatch(
              setSurchargeCostAmountDataSuccess(
                "MOVEDETAIL",
                newSurchargeCost,
                newTotalCost,
                newBalanceDue
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const updateFuelCostAmount = (
  moveId,
  fieldsToUpdate,
  newFuelCost,
  newTotalCost,
  newBalanceDue
) => {
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateMoveDetails response:", response);
          if (response.status == "ok") {
            dispatch(
              setFuelCostAmountDataSuccess(
                "MOVEDETAIL",
                newFuelCost,
                newTotalCost,
                newBalanceDue
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCostHourlyStartAction = (
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  newBalanceDue,
  timeStart
) => {
  console.log("setCostHourlyStartID", moveId, newMoveCost, timeStart);
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      console.log("token from costhourly start", token);
      let fieldsToUpdate = [
        {
          fieldId: "cost_hourly[" + moveCostId + "][start]",
          value: timeStart
        }
      ];
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("setCostHourlyStartResponse", response);
          if (response.status == "ok") {
            dispatch(
              setCostHourlyStartDataSuccess(
                "MOVEDETAIL",
                newMoveCost,
                newDiscount1Cost,
                newDiscount2Cost,
                newDiscount3Cost,
                newFuelCost,
                newInsuranceCost,
                newTotalCost,
                newBalanceDue,
                timeStart,
                response.data,
                "Start"
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCostHourlyStopAction = (
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  newBalanceDue,
  timeStop
) => {
  console.log("setCostHourlyStopID", newMoveCost, timeStop);
  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      console.log("token from costhourly stop", token);
      let fieldsToUpdate = [
        {
          fieldId: "cost_hourly[" + moveCostId + "][stop]",
          value: timeStop
        }
      ];
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("setCostHourlyStartResponse", response);
          if (response.status == "ok") {
            dispatch(
              setCostHourlyStopDataSuccess(
                "MOVEDETAIL",
                newMoveCost,
                newDiscount1Cost,
                newDiscount2Cost,
                newDiscount3Cost,
                newFuelCost,
                newInsuranceCost,
                newTotalCost,
                newBalanceDue,
                timeStop,
                response.data,
                "Stop"
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCostHourlyBreakAction = (
  moveId,
  moveCostId,
  newMoveCost,
  newDiscount1Cost,
  newDiscount2Cost,
  newDiscount3Cost,
  newFuelCost,
  newInsuranceCost,
  newTotalCost,
  newBalanceDue,
  timeBreak
) => {
  console.log(
    "setCostHourlyBreakID",
    moveId,
    moveCostId,
    newMoveCost,
    timeBreak
  );

  return dispatch => {
    dispatch(updateData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      let fieldsToUpdate = [
        {
          fieldId: "cost_hourly[" + moveCostId + "][breaks]",
          value: timeBreak
        }
      ];
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("setCostHourlyBreakResponse", response);
          if (response.status == "ok") {
            dispatch(
              setCostHourlyBreakDataSuccess(
                "MOVEDETAIL",
                newMoveCost,
                newDiscount1Cost,
                newDiscount2Cost,
                newDiscount3Cost,
                newFuelCost,
                newInsuranceCost,
                newTotalCost,
                newBalanceDue,
                timeBreak,
                response.data,
                "Stop"
              )
            );
          } else {
            dispatch(updateDataError("MOVEDETAIL", response.error));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(updateDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCompleteStage = move_record_id => {
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      setCompleteStageAPI(token, move_record_id)
        .then(response => {
          console.log("setStageState", response);
          if (response.status == "ok") {
            dispatch(setCompleteStageDataSuccess("MOVEDETAIL", response));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const moveDetailsAction = id => {
  return dispatch => {
    dispatch(getData("MOVEDETAIL"));
    AsyncStorage.getItem("access_token", (err, token) => {
      movedetails(token, id)
        .then(response => {
          console.log("response", response);
          if (response.status == "ok") {
            console.log("response is ok");
            dispatch(getDataSuccess("MOVEDETAIL", response.data));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};
