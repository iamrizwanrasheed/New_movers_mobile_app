import {
  FETCHING_DATA_LOGIN,
  FETCHING_DATA_SUCCESS_LOGIN,
  FETCHING_DATA_ERROR_LOGIN,
  FETCHING_DATA_FAILURE_LOGIN,
  USER_LOGOUT
} from "../constants/ActionType";

const initialState = {
  isFetching: false,
  errorLogin: false
};

export default function loginReducer(state = initialState, action) {
  if (action.item === "LOGIN") {
    switch (action.type) {
      case FETCHING_DATA_LOGIN:
        return {
          ...state,
          isFetching: true
        };
      case FETCHING_DATA_SUCCESS_LOGIN:
        return {
          ...state,
          isFetching: false,
          errorLogin: false
        };

      case FETCHING_DATA_ERROR_LOGIN:
        return {
          ...state,
          errorLogin: action.error,
          isFetching: false
        };
      case FETCHING_DATA_FAILURE_LOGIN:
        return {
          ...state,
          errorLogin: action.reason,
          isFetching: false
        };
      case USER_LOGOUT:
        return {};
      default:
        return state;
    }
  } else {
    return state;
  }
}
