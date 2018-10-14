import {
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_TOTAL_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COMPLETE_STAGE_DATA_SUCCESS,
  GET_PAYMENT_STATE_DATA_SUCCESS,
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_FAILURE,
  FETCHING_DATA_ERROR
} from "../constants/ActionType";

const initialState = {
  data: [],
  isFetching: false,
  error: false,
  confirmResult: null,
  costHourlyStartResult: null,
  costHourlyStopResult: null,
  costHourlyTotalResult: null,
  costHourlyBreakResult: null,
  payment: null
};

export default (moveDetailsReducer = (state = initialState, action) => {
  let newMoveCost;
  let timeStart;
  let move;
  if (action.item == "MOVEDETAIL") {
    switch (action.type) {
      case FETCHING_DATA:
        return {
          ...state,
          data: [],
          isFetching: true
        };
      case FETCHING_DATA_SUCCESS:
        return {
          ...state,
          data: action.data,
          isFetching: false,
          error: null
        };
      case FETCHING_DATA_ERROR:
        return {
          ...state,
          error: action.error,
          isFetching: false
        };
      case FETCHING_DATA_FAILURE:
        return {
          ...state,
          error: "Server Error",
          isFetching: false
        };
      case SET_CONFIRM_DATA_SUCCESS:
        return {
          ...state,
          confirmResult: action.data
        };
      case SET_COST_HOURLY_START_DATA_SUCCESS:
        newMoveCost = action.newMoveCost;
        timeStart = action.timeStart;
        move = {
          ...action.move,
          data: {
            ...action.move.data,
            money: {
              ...action.move.data.money,
              start_time: timeStart,
              move_cost: {
                ...action.move.data.money.move_cost,
                move_cost: newMoveCost
              }
            }
          }
        };
        return {
          ...state,
          data: move.data
        };

      case SET_COST_HOURLY_STOP_DATA_SUCCESS:
        newMoveCost = action.newMoveCost;
        timeStop = action.timeStop;
        move = {
          ...action.move,
          data: {
            ...action.move.data,
            money: {
              ...action.move.data.money,
              stop_time: timeStop,
              move_cost: {
                ...action.move.data.money.move_cost,
                move_cost: newMoveCost
              }
            }
          }
        };
        return {
          ...state,
          data: move.data
        };

      case SET_COST_HOURLY_TOTAL_DATA_SUCCESS:
        return {
          ...state,
          costHourlyTotalResult: action.data
        };

      case SET_COST_HOURLY_BREAK_DATA_SUCCESS:
        return {
          ...state,
          costHourlyBreakResult: action.data
        };

      case SET_COMPLETE_STAGE_DATA_SUCCESS:
        return {
          ...state,
          completeStageResult: action.data
        };

      case GET_PAYMENT_STATE_DATA_SUCCESS:
        return {
          ...state,
          payment: action.data
        };
      default:
        return state;
    }
  } else {
    return state;
  }
});
