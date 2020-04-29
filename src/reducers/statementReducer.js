import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  OPEN_DRIVERS
} from "../constants/ActionType";

const initialState = {
  data: [],
  isFetching: false,
  error: false,
  driverModalStatus: false
};

export default function statementReducer(state = initialState, action) {
  if (action.item === "STATEMENT") {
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
          firstTodayIndex: action.firstTodayIndex,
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
      case OPEN_DRIVERS:
        return {
          ...state,
          driverModalStatus: !action.driverModalStatus
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
