import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COMPLETE_STAGE_DATA_SUCCESS,
  GET_PAYMENT_STATE_DATA_SUCCESS,
  SET_PACKING_AMOUNT_DATA_SUCCESS,
  SET_OTHER_COST_AMOUNT_DATA_SUCCESS,
  SET_SURCHARGE_AMOUNT_DATA_SUCCESS
} from "../../constants/ActionType";
import {
  movedetails,
  mymails,
  staffs,
  compose,
  setConfirmAPI,
  setCompleteStageAPI,
  getPaymentStateAPI,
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

export const setCostHourlyStartDataSuccess = (
  item,
  newMoveCost,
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
  newTotalCost,
  newBalanceDue,
  timeBreak
) => {
  return {
    type: SET_COST_HOURLY_BREAK_DATA_SUCCESS,
    item,
    newMoveCost,
    newTotalCost,
    newBalanceDue,
    timeBreak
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

export const updateCharges = (moveId, fieldsToUpdate) => {
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      updateMoveDetails(token, moveId, fieldsToUpdate)
        .then(response => {
          console.log("updateChargesID", response);
          if (response.status == "ok") {
            console.log("update move detail");
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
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
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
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
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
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
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCostHourlyStartAction = (
  moveId,
  moveCostId,
  newMoveCost,
  newTotalCost,
  newBalanceDue,
  timeStart
) => {
  console.log("setCostHourlyStartID", moveId, newMoveCost, timeStart);
  return dispatch => {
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
                newTotalCost,
                newBalanceDue,
                timeStart,
                response.data,
                "Start"
              )
            );
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCostHourlyStopAction = (
  moveId,
  moveCostId,
  newMoveCost,
  newTotalCost,
  newBalanceDue,
  timeStop
) => {
  console.log("setCostHourlyStopID", newMoveCost, timeStop);
  return dispatch => {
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
                newTotalCost,
                newBalanceDue,
                timeStop,
                response.data,
                "Stop"
              )
            );
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const setCostHourlyBreakAction = (
  moveId,
  moveCostId,
  newMoveCost,
  newTotalCost,
  newBalanceDue,
  timeBreak
) => {
  console.log("setCostHourlyBreakID", move, newMoveCost, timeBreak);

  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      let fieldsToUpdate = [
        {
          fieldId: "cost_hourly[" + moveCostId + "][break]",
          value: timeStop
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
                newTotalCost,
                newBalanceDue,
                timeBreak,
              )
            );
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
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

export const getPaymentState = move_record_id => {
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      getPaymentStateAPI(token, move_record_id)
        .then(response => {
          console.log("getPayment:", response);
          if (response.status == "complete") {
            dispatch(getPaymentStateDataSuccess("MOVEDETAIL", response));
          }
        })
        .catch(err => {
          console.log("getPaymenterr", err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

export const myMailsAction = id => {
  return dispatch => {
    dispatch(getData("MAILS"));
    AsyncStorage.getItem("access_token", (err, token) => {
      mymails(token, id)
        .then(response => {
          console.log("response123", response);
          if (response.status == "ok") {
            dispatch(getDataSuccess("MAILS", response));
          }
        })
        .catch(err => {
          console.log("erorororor", err);
          dispatch(getDataFailure("MAILS"));
        });
    });
  };
};

export const getStaffsAction = () => {
  return dispatch => {
    dispatch(getData("STAFFS"));
    AsyncStorage.getItem("access_token", (err, token) => {
      staffs(token)
        .then(response => {
          console.log(response);
          if (response.status == "ok") {
            dispatch(getDataSuccess("STAFFS", response.staffs));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("STAFFS"));
        });
    });
  };
};

export const composeAction = data => {
  return dispatch => {
    dispatch(getData("COMPOSE"));
    AsyncStorage.getItem("access_token", (err, token) => {
      compose(
        token,
        data
      )
        .then(response => {
          console.log(response);
          if (response.status == "ok") {
            dispatch(getDataSuccess("COMPOSE", response));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("COMPOSE"));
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
