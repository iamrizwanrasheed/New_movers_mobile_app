import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_INIT,
  SET_CONFIRM_DATA_INIT,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_INIT,
  SET_COST_HOURLY_TOTAL_DATA_SUCCESS,
  SET_COST_HOURLY_TOTAL_DATA_INIT,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_INIT,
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
  setCostHourlyStartAPI,
  setCostHourlyStopAPI,
  setCostHourlyTotalAPI,
  setCostHourlyBreakAPI,
  setCompleteStageAPI,
  getPaymentStateAPI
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
export const setConfirmDataSuccess = (item, data = null) => {
  return {
    type: SET_CONFIRM_DATA_SUCCESS,
    item,
    data
  };
};
export const setConfirmDataInit = item => {
  return {
    type: SET_CONFIRM_DATA_INIT,
    item
  };
};

export const setCostHourlyStartDataSuccess = (
  item,
  move,
  newMoveCost,
  timeStart
) => {
  return {
    type: SET_COST_HOURLY_START_DATA_SUCCESS,
    item,
    move,
    newMoveCost,
    timeStart
  };
};

export const setCostHourlyStopDataSuccess = (
  item,
  move,
  newMoveCost,
  timeStop
) => {
  return {
    type: SET_COST_HOURLY_STOP_DATA_SUCCESS,
    item,
    move,
    newMoveCost,
    timeStop
  };
};

export const setCostHourlyBreakDataSuccess = (item, data = null) => {
  return {
    type: SET_COST_HOURLY_BREAK_DATA_SUCCESS,
    item,
    data
  };
};
export const setCostHourlyBreakDataInit = item => {
  return {
    type: SET_COST_HOURLY_BREAK_DATA_INIT,
    item
  };
};
export const setCompleteStageDataSuccess = (item, data = null) => {
  return {
    type: SET_COMPLETE_STAGE_DATA_SUCCESS,
    item,
    data
  };
};
export const setCompleteStageDataInit = item => {
  return {
    type: SET_COMPLETE_STAGE_DATA_INIT,
    item
  };
};
export const getPaymentStateDataSuccess = (item, data = null) => {
  return {
    type: GET_PAYMENT_STATE_DATA_SUCCESS,
    item,
    data
  };
};

// confirm action( accept action ,when email sent and driver not answered)
export const setConfirmAction = move_record_id => {
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      console.log("move id", move_record_id, token);
      setConfirmAPI(token, move_record_id)
        .then(response => {
          console.log("setConfirmResponse", response);
          if (response.status == "ok") {
            dispatch(setConfirmDataSuccess("MOVEDETAIL", response));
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

// update cost hourly start time
// export const setCostHourlyStartAction = (move_record_id, start_time) => {
//   console.log("setCostHourlyStartID", move_record_id, start_time);
//   return dispatch => {
//     AsyncStorage.getItem("access_token", (err, token) => {
//       console.log("token from costhourly start");
//       dispatch(setCostHourlyStartDataSuccess("MOVEDETAIL", move));
//       // setCostHourlyStartAPI(token, move_record_id, start_time, "start")
//       //   .then(response => {
//       //     console.log("setCostHourlyStartResponse", response);
//       //     if (response.status == "ok") {
//       //       dispatch(setCostHourlyStartDataSuccess("MOVEDETAIL", response));
//       //     }
//       //   })
//       //   .catch(err => {
//       //     console.log(err);
//       //     dispatch(getDataFailure("MOVEDETAIL"));
//       //   });
//     });
//   };
// };

export const setCostHourlyStartAction = (move, newMoveCost, timeStart) => {
  console.log("setCostHourlyStartID", move, newMoveCost, timeStart);
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      console.log("token from costhourly start", token);
      dispatch(
        setCostHourlyStartDataSuccess(
          "MOVEDETAIL",
          move,
          newMoveCost,
          timeStart
        )
      );
      // setCostHourlyStartAPI(token, move_record_id, start_time, "start")
      //   .then(response => {
      //     console.log("setCostHourlyStartResponse", response);
      //     if (response.status == "ok") {
      //       dispatch(setCostHourlyStartDataSuccess("MOVEDETAIL", response));
      //     }
      //   })
      //   .catch(err => {
      //     console.log(err);
      //     dispatch(getDataFailure("MOVEDETAIL"));
      //   });
    });
  };
};

export const setCostHourlyStopAction = (move, newMoveCost, timeStop) => {
  console.log("setCostHourlyStopID", move, newMoveCost, timeStop);
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      console.log("token from costhourly start", token);
      dispatch(
        setCostHourlyStopDataSuccess("MOVEDETAIL", move, newMoveCost, timeStop)
      );
      // setCostHourlyStartAPI(token, move_record_id, start_time, "start")
      //   .then(response => {
      //     console.log("setCostHourlyStartResponse", response);
      //     if (response.status == "ok") {
      //       dispatch(setCostHourlyStartDataSuccess("MOVEDETAIL", response));
      //     }
      //   })
      //   .catch(err => {
      //     console.log(err);
      //     dispatch(getDataFailure("MOVEDETAIL"));
      //   });
    });
  };
};

// update cost hourly stop time
// export const setCostHourlyStopAction = (move_record_id, stop_time) => {
//   // console.log("setConfirmRestponseID", move_record_id);
//   return dispatch => {
//     AsyncStorage.getItem("access_token", (err, token) => {
//       setCostHourlyStopAPI(token, move_record_id, stop_time)
//         .then(response => {
//           console.log("setCostHourlyStopResponse", response);
//           if (response.status == "ok") {
//             dispatch(setCostHourlyStopDataSuccess("MOVEDETAIL", response));
//           }
//         })
//         .catch(err => {
//           console.log(err);
//           dispatch(getDataFailure("MOVEDETAIL"));
//         });
//     });
//   };
// };

// update cost hourly total time
export const setCostHourlyTotalAction = (move_record_id, total_time) => {
  // console.log("setConfirmRestponseID", move_record_id);
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      setCostHourlyTotalAPI(token, move_record_id, total_time)
        .then(response => {
          console.log("setCostHourlyTotalResponse", response);
          if (response.status == "ok") {
            dispatch(setCostHourlyTotalDataSuccess("MOVEDETAIL", response));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

// update cost hourly break time
export const setCostHourlyBreakAction = (move_record_id, break_time) => {
  // console.log("setConfirmRestponseID", move_record_id);
  return dispatch => {
    AsyncStorage.getItem("access_token", (err, token) => {
      setCostHourlyBreakAPI(token, move_record_id, break_time)
        .then(response => {
          console.log("setCostHourlyBreakResponse", response);
          if (response.status == "ok") {
            dispatch(setCostHourlyBreakDataSuccess("MOVEDETAIL", response));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};

// stage state save action( when complete the move )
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

// get payment state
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
            dispatch(getDataSuccess("MOVEDETAIL", response));
          }
        })
        .catch(err => {
          console.log(err);
          dispatch(getDataFailure("MOVEDETAIL"));
        });
    });
  };
};
