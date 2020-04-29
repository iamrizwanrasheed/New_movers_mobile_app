import {
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_ERROR,
  FETCHING_DATA_FAILURE,
  OPEN_USERS_STATEMENT,
  OPEN_STATEMENT_USER_SELECT
} from "../constants/ActionType";

const initialState = {
  data: [],
  isFetching: false,
  error: false,
  userStatementModalStatus: false,
  profileInStatement: {}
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
      case OPEN_USERS_STATEMENT:
        return {
          ...state,
          userStatementModalStatus: !action.userStatementModalStatus
        };
      case OPEN_STATEMENT_USER_SELECT:
        return {
          ...state,
          profileInStatement: action.profileInStatement
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
