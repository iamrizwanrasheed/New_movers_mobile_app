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
  SET_COMPLETE_STAGE_DATA_INIT,
  GET_PAYMENT_STATE_DATA_SUCCESS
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
  timeStart,
  subStage
) => {
  return {
    type: SET_COST_HOURLY_START_DATA_SUCCESS,
    item,
    newMoveCost,
    timeStart,
    subStage
  };
};

export const setCostHourlyStopDataSuccess = (
  item,
  newMoveCost,
  timeStop,
  subStage
) => {
  return {
    type: SET_COST_HOURLY_STOP_DATA_SUCCESS,
    item,
    newMoveCost,
    timeStop,
    subStage
  };
};

export const setCostHourlyBreakDataSuccess = (
  item,
  move,
  newMoveCost,
  timeStop
) => {
  return {
    type: SET_COST_HOURLY_BREAK_DATA_SUCCESS,
    item,
    move,
    newMoveCost,
    timeStop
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
            // dispatch(
            //   setCostHourlyStartDataSuccess(
            //     "MOVEDETAIL",
            //     newMoveCost,
            //     timeStart,
            //     "Start"
            //   )
            // );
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
                timeStart,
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
                timeStop,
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
                timeBreak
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
