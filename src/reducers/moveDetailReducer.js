import {
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_TOTAL_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COMPLETE_STAGE_DATA_SUCCESS,
  GET_PAYMENT_STATE_DATA_SUCCESS,
  UPDATE_MOVE_DETAIL_SUCCESS,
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
  let data;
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
        console.log("state when confirm", state);
        data = {
          ...state.data,
          move: action.response.move
        };
        return {
          ...state,
          data: data
        };

      case SET_COST_HOURLY_START_DATA_SUCCESS:
        data = {
          ...state.data,
          sub_stage: action.subStage,
          money: {
            ...state.data.money,
            start_time: action.timeStart,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.newMoveCost
            }
          }
        };
        return {
          ...state,
          data: data
        };

      case SET_COST_HOURLY_STOP_DATA_SUCCESS:
        data = {
          ...state.data,
          sub_stage: action.subStage,
          money: {
            ...state.data.money,
            stop_time: action.timeStop,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.newMoveCost
            }
          }
        };
        return {
          ...state,
          data: data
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
